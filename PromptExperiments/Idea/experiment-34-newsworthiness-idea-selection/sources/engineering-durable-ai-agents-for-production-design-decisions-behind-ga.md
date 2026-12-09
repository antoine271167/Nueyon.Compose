# Engineering Durable AI Agents for Production: Design Decisions Behind the GA Release of the Durable Extension for Microsoft Agent Framework

Official source: https://devblogs.microsoft.com/agent-framework/engineering-durable-ai-agents-for-production-design-decisions-behind-ga/
Publication date (official RSS UTC): 2026-12-01

Why Durable Agents Require More Than Saving Chat History
Durable execution isn’t just about preserving what an agent remembers. It’s about preserving what it has already done.
We recently released the General Availability (GA) of the Durable Task extension for Microsoft Agent Framework [https://techcommunity.microsoft.com/blog/appsonazureblog/durable-task-extension-for-microsoft-agent-framework-is-now-generally-available/4571100] across both .NET (Microsoft.Agents.AI.DurableTask and Microsoft.Agents.AI.Hosting.AzureFunctions) and Python (agent-framework-durabletask and agent-framework-azurefunctions). For anyone new to these packages, Durable Task [https://learn.microsoft.com/en-us/azure/durable-task/sdks/durable-task-overview] lets an application save execution progress outside the worker process so it can recover after a restart or scale down while waiting for external input, and Azure Durable Task Scheduler (DTS) [https://learn.microsoft.com/en-us/azure/durable-task/scheduler/durable-task-scheduler] is the managed Azure backend that stores that state and dispatches the work. The Durable Task extension brings that execution model to Microsoft Agent Framework so you can run stateful agents as Durable Entities and coordinate multi-step workflows as durable orchestrations. For setup and runnable examples, see the Durable Extension docs [https://learn.microsoft.com/en-us/agent-framework/hosting/durable-extension], .NET samples [https://github.com/microsoft/agent-framework-durable-extension/tree/main/dotnet/samples], and Python samples [https://github.com/microsoft/agent-framework-durable-extension/tree/main/python/samples].
Imagine a support agent opens a ticket, but your app times out before it gets the reply. When the app retries, how does it know whether to return the original result or open a second ticket? The chat history tells you what the user asked. It doesn’t tell you whether the work finished.
The core design decision I want to unpack in this post is why conversation history and proof that a request completed need to be stored separately, and how that shaped the GA architecture. Once a turn is durably recorded as complete, the extension can recognize a retry of that request without running the turn again, even if older messages have been trimmed to stay within entity storage limits or stored in an external history provider. If a failure happens after a tool created the ticket but before turn completion was saved, the tool still needs its own idempotency check to prevent duplicate tickets, while the durable entity guarantees that completed turns, bounded history retention, and rolling v1-to-v2 worker upgrades behave predictably in production.
Reaching this milestone was a true team effort across the Durable Task and Microsoft Agent Framework engineering teams. I want to thank Ahmed Muhsin, Laveesh Rohra, Nick Greenfield, and Chris Gillum for their close partnership, deep architectural reviews, and dedication to shaping everything from the Schema 2.0.0 state contract and retention engine to the rolling upgrade mechanics and developer experience.
Here are the five core engineering design decisions behind the GA architecture.
Design Decision 1: Separating Execution Control from Conversation History (Schema 2.0.0)
In early preview releases (Schema 1.0.0 through 1.2.0), a Durable Agent entity stored everything inside a single chronological array: data.conversationHistory. When a caller sent a RunRequest with a correlationId, the entity appended a DurableAgentStateRequest entry, invoked the model, and appended a DurableAgentStateResponse (or DurableAgentStateErrorResponse) entry tagged with that same correlationId. Both duplicate-delivery checks and client polling (AgentRunHandle) scanned data.conversationHistory to determine whether a correlation ID had already completed.
That design was simple, but it created a fundamental architectural conflict: you could not prune old messages from conversationHistory to stay under the 1 MiB entity limit, or store the transcript in an external database, without erasing the proof that a request had already finished.
How Schema 2.0.0 Splits the Mailbox from the Transcript
Schema 2.0.0 (schemaVersion: "2.0.0") resolves this conflict by separating execution control state (the entity’s durable mailbox) from model context state (the conversation transcript):
DurableAgentState Schema 2.0.0 separates protected execution control state (completionReceipts, terminalResults, historyBinding, and session) from evictable model context state (conversationHistory).
Each section of data now serves one distinct purpose:
completionReceipts[correlationId]: A compact, permanent record proving that a request with correlationId finished, capturing its terminal outcome ("succeeded" or "failed"), completedAt timestamp, and resultState ("available" or "unavailable"). Completion receipts are never removed when transcript history is pruned or when result payloads expire.
terminalResults[correlationId]: The full caller-visible response or error envelope for a completed turn. To keep completed response payloads from bloating entity state forever, terminal results are retained for a configurable 60-second delivery window (ResultRetentionPeriod = TimeSpan.FromSeconds(60) in .NET). Once that window expires, a scheduled entity self-signal (CheckAndExpireResults) removes the heavy response payload from terminalResults and flips the receipt’s resultState from "available" to "unavailable" (recording resultUnavailableAt).
historyBinding: The sealed ownership metadata (ownerKind and providerKey) that locks which subsystem owns the conversation transcript for the lifetime of the session.
session: The serialized AgentSession continuation state (such as external provider keys, a cloud service conversationId, or an external runtime sessionId) required to rehydrate the session on a different worker after a restart.
conversationHistory: The chronological list of request, response, errorResponse, and compaction entries. In Schema 2.0.0, conversationHistory is used purely as model context when the entity owns the transcript (ownerKind: "durableState"). It is never queried for request completion, which means old exchanges can be evicted safely under byte-size pressure or omitted entirely ([]) when an external provider owns the history.
truncation: Cumulative diagnostic metadata (evictedMessageCount, firstEvictedAt, lastEvictedAt) updated whenever automatic history retention evicts older turns.
The Core Idempotency Guarantee
By decoupling completionReceipts and terminalResults from conversationHistory, Schema 2.0.0 enforces a strict invariant:
Evicting old conversation turns or expiring a 60-second delivery payload can never make a completed correlationId executable again.
When AgentEntity.Run receives a RunRequest, it checks DurableAgentStateOutcomeResolver.Resolve before constructing the agent or validating input messages:
If no receipt exists (Pending), the entity clones its state into an isolated working copy, runs the agent, records the new receipt and terminal result, applies retention on the working copy, and commits this.State once at the very end of the operation. If an unhandled exception occurs mid-turn, the working copy is discarded and persisted state remains untouched.
If a receipt exists and resultState is "available" within resultExpiresAt, the entity returns the cached AgentResponse immediately without calling the model.
If a receipt exists and resultState is "unavailable" (after the 60-second window), the runtime refuses to re-run the request and throws DurableAgentResultUnavailableException carrying the original completion outcome.
Python Parity (agent-framework-durabletask and agent-framework-azurefunctions)
The Python packages implement the exact same Schema 2.0.0 envelope in DurableAgentState (_shared_agent_state.py and _entities.py). Python entities write the identical completionReceipts, terminalResults, historyBinding, session, truncation, and conversationHistory JSON structure, use the same 60-second default delivery window (response_delivery_window_seconds=60 with the expire_responses entity operation), and resolve duplicate correlation IDs through try_get_agent_response before invoking the underlying Python Agent.
Design Decision 2: One Explicit History Owner Per Session (durableState, historyProvider, modelService)
Microsoft Agent Framework supports multiple ways to persist and supply conversation context across turns:
The built-in Durable Entity state via an operation-scoped DurableChatHistoryProvider.
A custom ChatHistoryProvider backed by an external store (such as Redis, SQL, or Cosmos DB).
A cloud model service that manages conversation threads server-side (such as Azure AI Foundry).
An external stateful agent runtime (such as GitHubCopilotAgent backed by GitHub.Copilot.SDK).
If an agent stores its transcript in an external database or server-managed thread, also copying every turn into data.conversationHistory inside the Durable Entity wastes storage and risks feeding duplicate history to the model on subsequent turns. Worse, if a configuration change mid-session switches an agent from an external ChatHistoryProvider to entity-owned history, the agent would silently read an empty conversationHistory and lose its prior context.
Sealing historyBinding on the First Turn
In Schema 2.0.0, DurableAgentHistoryOwnershipResolver inspects the restored AgentSession and agent configuration on the first turn, determines the authoritative history owner, and seals that binding into data.historyBinding:
Ownership Mode
historyBinding.ownerKind
Where the Transcript Lives
data.conversationHistory in Entity
What data.session Persists
Entity-Owned (Default)
"durableState"
Inside the Durable Entity via DurableChatHistoryProvider (providerKey: "durable-state.v1")
Populated with all retained request and response entries
Session metadata with duplicate in-memory history stripped
External ChatHistoryProvider
"historyProvider"
External store (Redis, Cosmos DB, SQL, JSON file)
Empty ([])
Provider continuation keys (ChatHistoryProvider.StateKeys)
Service-Managed Thread
"modelService"
Cloud model service (e.g., Azure AI Foundry thread)
Empty ([])
Service conversation ID (ChatClientAgentSession.ConversationId)
Opaque Agent Session (CurrentRequestOnly)
"historyProvider"
External agent runtime (e.g., GitHubCopilotAgentSession with explicit ProviderKey)
Empty ([])
Agent session continuation (e.g., {"sessionId":"<guid>"})
On every subsequent turn (including after a cold worker restart), DurableAgentHistoryBinding validates the active agent configuration and restored data.session continuation state against the sealed historyBinding. If the owner kind or providerKey changes, or if required continuation keys are missing from data.session, the entity fails closed with DurableAgentHistoryBindingMismatchException before calling the model.
C# Example: 11_GitHubCopilotAgent Surviving a Full Worker Restart During a Human-in-the-Loop Orchestration
A practical example of why explicit history ownership and data.session continuation matter is the 11_GitHubCopilotAgent sample (Microsoft.Agents.AI.GitHub.Copilot / GitHub.Copilot.SDK).
GitHub.Copilot.SDK maintains its own stateful sessions on disk under COPILOT_HOME/session-state/{sessionId} and resumes them via ResumeSessionAsync(sessionId). Because GitHubCopilotAgent derives directly from AIAgent rather than ChatClientAgent, default entity history preloading (PreloadEntityHistory) would prepend prior turns from data.conversationHistory into the new turn’s prompt while GitHubCopilotAgent also resumes the existing Copilot session, duplicating the conversation.
Configuring ReplayMode = DurableAgentHistoryReplayMode.CurrentRequestOnly and an explicit ProviderKey locks the session to external history ownership:
options.AddAIAgent(
copilotAgent,
timeToLive: TimeSpan.FromHours(1),
configureHistory: history =>
{
history.ReplayMode = DurableAgentHistoryReplayMode.CurrentRequestOnly;
history.ProviderKey = new DurableAgentHistoryProviderKey("github-copilot-session.v1");
});
With this configuration:
AgentEntity passes only the current turn’s request.Messages to GitHubCopilotAgent.
data.conversationHistory remains empty ([]), avoiding double persistence.
GitHubCopilotAgentSession.SessionId is persisted inside data.session ({"sessionId":"<guid>"}) alongside completionReceipts and terminalResults.
You can then orchestrate GitHubCopilotAgent inside a Durable Task orchestration that pauses for human approval across a complete worker shutdown:
public static async Task<CopilotIncidentResult> RunIncidentOrchestrationAsync(
TaskOrchestrationContext context,
CopilotIncidentInput input)
{
DurableAIAgent agent = context.GetAgent(AgentName);
AgentSession session = await agent.CreateSessionAsync();
// Turn 1: Ask Copilot to diagnose the incident and propose a remediation plan.
AgentResponse planResponse = await agent.RunAsync(
$"Diagnose this incident and propose a step-by-step remediation plan: {input.IncidentSummary}",
session);
// Publish the proposed plan via custom status and wait for human approval within the SLA window.
int slaMinutes = Math.Max(1, input.ApprovalTimeoutMinutes);
context.SetCustomStatus(
$"Waiting for human approval ({ApprovalEventName}) within {slaMinutes}m SLA. Proposed plan: {planResponse.Text}");
using CancellationTokenSource timerCts = new();
Task<bool> approvalTask = context.WaitForExternalEvent<bool>(ApprovalEventName);
DateTime slaDeadline = context.CurrentUtcDateTime.AddMinutes(slaMinutes);
Task timeoutTask = context.CreateTimer(slaDeadline, timerCts.Token);
Task winner = await Task.WhenAny(approvalTask, timeoutTask);
if (ReferenceEquals(winner, timeoutTask))
{
return new CopilotIncidentResult(
ProposedPlan: planResponse.Text,
Approved: false,
TimedOut: true,
FinalResolution: $"Remediation timed out after {slaMinutes} minutes waiting for operator approval.");
}
timerCts.Cancel();
bool approved = await approvalTask;
if (!approved)
{
return new CopilotIncidentResult(
ProposedPlan: planResponse.Text,
Approved: false,
TimedOut: false,
FinalResolution: "Remediation cancelled by human operator.");
}
// Turn 2: Resume the exact same GitHubCopilotAgentSession on a new worker host after approval.
AgentResponse executionResponse = await agent.RunAsync(
"The operator approved the remediation plan. Provide the exact verification steps for the approved plan.",
session);
return new CopilotIncidentResult(
ProposedPlan: planResponse.Text,
Approved: true,
TimedOut: false,
FinalResolution: executionResponse.Text);
}
In 11_GitHubCopilotAgent, Host 1 executes Turn 1, checkpoints at WaitForExternalEvent("Approval"), and shuts down completely so zero worker processes remain running while waiting for the operator. When the operator approves, Host 2 starts up as a fresh worker process, delivers the approval event, replays the orchestration past Turn 1 without re-invoking Copilot, rehydrates GitHubCopilotAgentSession.SessionId from data.session, and calls ResumeSessionAsync on Turn 2.
Python Alignment
In Python (agent-framework-durabletask and agent-framework-azurefunctions), _entities.py resolves history ownership using the same three ownerKind values ("durableState", "historyProvider", and "modelService"). When an agent uses the built-in InMemoryHistoryProvider, the durable runtime replaces it per run with DurableHistoryProvider (providerKey: "durable-state.v1"). When a custom history provider subclass or service-owned session (store=True / service_session_id) is active, Python seals data.historyBinding and persists the session continuation in data.session without duplicating messages in data.conversationHistory.
Design Decision 3: Three Separate Controls for Lifecycle, Context Window, and Entity Storage (TimeToLive, CompactionProvider, and HistoryRetentionMode.Auto)
A common misconception when building stateful agents is treating “memory management” as a single knob. In practice, long-running agent sessions face three completely different resource limits:
Idle Entity Accumulation: Thousands of finished customer support sessions sitting idle in the Task Hub forever.
LLM Context Window & Token Cost: Sending 100 turns of raw history to the model on Turn 101 when the model only needs a sliding window or summary of recent context.
Backend Entity Storage Limits: Accumulating large tool-call payloads inside data.conversationHistory until the serialized Durable Entity approaches the 1 MiB backend state limit.
Rather than overloading one setting, the GA design provides three independent controls (plus optional blob payload offloading in Python):
Control
What It Bounds
What It Removes
Effect on Durable Entity State
1. Entity TTL (TimeToLive)
Lifetime of an idle session entity
Deletes the entire Durable Entity after inactivity (CheckAndDeleteIfExpired)
Whole entity is removed once idle past DefaultTimeToLive or per-agent timeToLive
2. Model Context Compaction (CompactionProvider)
Tokens / turns sent to the LLM on each call
Summarizes or filters messages in the model input pipeline (e.g., SlidingWindowStrategy)
By default (KeepAll / keep_all), full transcript remains in data.conversationHistory; in Python, retention="follow_compaction" optionally prunes excluded entries on flush
3. Automatic Durable History Retention (HistoryRetentionMode.Auto)
UTF-8 serialized byte size of the entire Durable Entity (MaxStateBytes, 1 MiB default)
Evicts oldest complete user/tool/assistant exchange groups when state reaches >= 0.85 high watermark down to <= 0.70 low watermark
Prunes old transcript groups in data.conversationHistory, updates data.truncation, and preserves completionReceipts, terminalResults, historyBinding, and session
Why Entity Storage Retention Uses Dual Byte Watermarks (0.85 / 0.70) and Atomic Exchange Groups
When entity-owned history is active (ownerKind: "durableState"), counting messages is an unreliable way to prevent storage overflows: one tool call returning a 200 KiB JSON document consumes more space than 500 short text messages.
DurableAgentStateRetention measures the entire escaped UTF-8 JSON byte size of DurableAgentState:
Byte Budget (MaxStateBytes): Defaults to 1 MiB (1,048,576 bytes) when HistoryRetentionMode.Auto is enabled.
High Watermark (0.85 default): As long as the staged entity state at the end of a turn is strictly below 85% of MaxStateBytes, no eviction runs.
Low Watermark (0.70 default): When the staged state reaches or exceeds 85% of the budget, retention evicts the oldest eligible conversation groups until the serialized size drops to or below 70% of the budget. That 15% hysteresis band prevents the entity from running compaction on every single subsequent turn.
Atomic Exchange Groups: Retention never splits a turn or leaves an orphaned FunctionResultContent without its matching FunctionCallContent. It groups entries by correlationId and tool callId into atomic connected components, always protecting system messages, the newest exchange group, and all mailbox control state (completionReceipts, terminalResults, historyBinding, session).
Configuring HistoryRetentionMode.Auto and Model Compaction in C#
In .NET, you configure HistoryRetentionMode.Auto on DurableAgentsOptions alongside your agent’s ChatHistoryProvider or context reduction pipeline:
using Microsoft.Agents.AI;
using Microsoft.Agents.AI.DurableTask;
using Microsoft.DurableTask.Client.AzureManaged;
using Microsoft.DurableTask.Worker.AzureManaged;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);
string dtsConnectionString = builder.Configuration["DURABLE_TASK_SCHEDULER_CONNECTION_STRING"]!;
// Register a ChatClientAgent (optionally configured with your model context reduction / CompactionProvider pipeline)
AIAgent assistantAgent = chatClient.AsAIAgent(
name: "OrderSupportAgent",
instructions: "You help customers track orders and expedite replacements.");
builder.Services.ConfigureDurableAgents(
options =>
{
// Enable automatic byte-budgeted entity history retention (1 MiB budget, 85% high / 70% low watermarks)
options.HistoryRetentionMode = DurableAgentHistoryRetentionMode.Auto;
options.MaxStateBytes = 1_048_576;
options.HistoryRetentionHighWatermark = 0.85;
options.HistoryRetentionLowWatermark = 0.70;
// Retain caller-visible terminal result payloads for 60 seconds while keeping completionReceipts permanently
options.ResultRetentionPeriod = TimeSpan.FromSeconds(60);
// Expire idle session entities after 24 hours of inactivity
options.AddAIAgent(assistantAgent, timeToLive: TimeSpan.FromHours(24));
},
workerBuilder: worker => worker.UseDurableTaskScheduler(dtsConnectionString),
clientBuilder: client => client.UseDurableTaskScheduler(dtsConnectionString));
Python Parity: DurableAgentRetentionOptions, CompactionProvider, and azure-blob-payloads
In Python, DurableAIAgentWorker and AgentFunctionApp implement the same 1,048,576-byte default pressure budget (high_watermark=0.85, low_watermark=0.70, response_delivery_window_seconds=60) and emit the same OpenTelemetry metrics under the shared agent_framework.durabletask meter. You can pair CompactionProvider (SlidingWindowStrategy) with either retention="keep_all" (relying on the byte watermark budget) or retention="follow_compaction" (eagerly pruning turns excluded by CompactionProvider on flush).
For workflows and agents that pass multi-megabyte inputs or outputs across orchestration boundaries, the Python packages also offer an opt-in azure-blob-payloads extra (pip install "agent-framework-durabletask[azure-blob-payloads]"), which transparently offloads payloads above a configurable threshold (such as 256 KiB, up to 10 MiB) to Azure Blob Storage via BlobPayloadStore.
Design Decision 4: Zero-Downtime Rolling Upgrades Without Creating a New Task Hub (dafx-v2- and Work-Item Filtering)
Introducing Schema 2.0.0 raised a critical deployment question: how do you roll out a breaking entity state schema change to a live production service without downtime and without forcing teams to provision a new Task Hub?
Why Shared Task Hubs Break Naive Rolling Upgrades
During a rolling deployment in Azure Container Apps, Kubernetes, or Azure Functions, old v1 workers and upgraded v2 workers run concurrently against the same Task Hub while old replicas drain:
If both v1 and v2 workers register the same entity name (dafx-OrderSupportAgent), a v2 worker can create a new session in Schema 2.0.0 at @dafx-ordersupportagent@session1. If Turn 2 of that session lands on a v1 worker before it drains, the v1 worker crashes trying to parse Schema 2.0.0.
Conversely, if a v2 worker picks up an active v1 session (@dafx-ordersupportagent@legacySession) and upgrades it in-place to Schema 2.0.0 while v1 workers are still running, any subsequent turn routed to a v1 worker also fails.
Solving Coexistence with Versioned Entity Names (dafx-v2-) and Work-Item Filtering
To isolate v1 and v2 entities on the same Task Hub, the GA runtime combines versioned entity naming (dafx-v2-{agent}) with Durable Task queue-based work-item filtering (builder.UseWorkItemFilters() in .NET, worker.use_work_item_filters() in Python, and "workItemFilteringEnabled": true in Azure Functions host.json).
In the Durable Task Scheduler (DTS) backend:
Legacy v1 workers do not advertise entity filters and poll the shared base entity queue.
Upgraded v2 workers advertise explicit WorkItemFilters listing their registered entity names. DTS creates a dedicated filtered queue for each advertised entity name and routes matching @<entityName>@<key> signals exclusively to workers advertising that filter.
This enables a two-phase rolling upgrade on your existing Task Hub:
Two-phase zero-downtime migration on a shared Task Hub: Phase 1 isolates new v2 sessions via work-item filtering while v1 workers drain; Phase 2 upgrades legacy v1 entities in-place on their next turn.
Phase 1: Side-by-Side Coexistence (ProcessLegacyEntities = false)
When you deploy v2 workers in Phase 1 (the default):
Automatic Filter Registration: In .NET, ConfigureDurableAgents automatically registers dafx-v2-{agent} and calls builder.UseWorkItemFilters().
New Sessions Use dafx-v2-: Calling CreateSessionAsync() mints @dafx-v2-{agent}@{key}. DTS routes these signals exclusively to v2 workers, which write Schema 2.0.0.
Existing v1 Sessions Stay on v1 Workers: Parsing an existing @dafx-{agent}@{key} session ID preserves EntityVersion = 1. Because no v2 worker filters on dafx-{agent} during Phase 1, existing v1 sessions remain on the base queue and are processed by the remaining v1 workers.
Orchestration Replay Safety: If an in-flight orchestration called a v1 entity before the upgrade and replays on a v2 worker, DurableAIAgent preserves the replayed EntityVersion = 1 from the history response so subsequent turns in that orchestration continue targeting the same entity address.
Phase 2: In-Place Legacy Cutover (ProcessLegacyEntities = true)
Once all v1 workers have drained and stopped, you enable Phase 2 to take over and upgrade legacy @dafx-{agent}@{key} entities in-place:
builder.Services.ConfigureDurableAgents(
options =>
{
// Phase 2: Register both dafx-v2-{agent} and legacy dafx-{agent} entities
// (Can also be enabled via environment variable DURABLE_AGENTS_PROCESS_LEGACY_ENTITIES=true)
options.ProcessLegacyEntities = true;
options.HistoryRetentionMode = DurableAgentHistoryRetentionMode.Auto;
options.AddAIAgent(assistantAgent);
},
workerBuilder: worker => worker.UseDurableTaskScheduler(dtsConnectionString),
clientBuilder: client => client.UseDurableTaskScheduler(dtsConnectionString));
In Azure Functions (host.json), ensure work-item filtering is enabled on the Durable Task storage provider:
{
"version": "2.0",
"extensions": {
"durableTask": {
"storageProvider": {
"type": "azureManaged",
"connectionStringName": "DURABLE_TASK_SCHEDULER_CONNECTION_STRING",
"workItemFilteringEnabled": true
}
}
}
}
When ProcessLegacyEntities = true, v2 workers advertise filters for both dafx-v2-{agent} and dafx-{agent}. There is no offline migration script to run: the next time an existing @dafx-{agent}@{key} session receives a message, the v2 worker converts its loaded Schema 1.x state in-place to Schema 2.0.0 (converting historical responses into completionReceipts and terminalResults and sealing historyBinding) as part of the turn’s atomic commit.
Python Parity for Two-Phase Migration
The Python packages (agent-framework-durabletask and agent-framework-azurefunctions) use the exact same dafx-v2-{agent} entity naming and work-item filtering protocol:
Phase 1: Pass deployment_mode="two_phase" (or set DURABLE_AGENTS_DEPLOYMENT_MODE=two_phase) on DurableAIAgentWorker or AgentFunctionApp (with acknowledge_host_filtering=True on AgentFunctionApp), and configure DurableAIAgentClient(client, entity_version=2). The worker calls worker.use_work_item_filters() and registers dafx-v2-{agent}.
Phase 2: Once v1 workers drain, set process_legacy_entities=True on DurableAIAgentWorker or AgentFunctionApp. The worker registers both dafx-v2-{agent} and dafx-{agent} and upgrades loaded 1.x state in-place to Schema 2.0.0 on the next turn.
Design Decision 5: End-to-End Visibility in the Durable Task Scheduler (DTS) Dashboard
Versioned entity names (@dafx-v2-{agent}@{sessionId}) and external history providers are only production-ready if operators can inspect them clearly in the Durable Task Scheduler (DTS) Dashboard.
The updated DTS Dashboard unifies v1 and v2 sessions while giving you visibility into both entity-owned transcripts and raw Schema 2.0.0 control state:
1. Unified Agents List Across v1 and v2 Generations
When the Dashboard queries v1/taskhubs/entities/query with the dafx- prefix, both legacy @dafx-{agent}@{sessionId} and upgraded @dafx-v2-{agent}@{sessionId} entities are returned. The Dashboard strips either dafx- or dafx-v{N}- so both generations group cleanly under the logical agent name (OrderSupportAgent), while preserving the exact underlying instanceId (?instanceId=) for state queries and session deletion:
The Durable Task Scheduler Dashboard groups both legacy dafx- and upgraded dafx-v2- entity sessions under the logical agent name.
2. Inspecting a v2 Session with Entity-Owned History (DurableChatHistoryProvider)
When the Durable Entity owns the conversation history (ownerKind: "durableState", providerKey: "durable-state.v1"), DurableChatHistoryProvider stores all user requests, assistant responses, tool calls (functionCall), tool outputs (functionResult), and token usage inside data.conversationHistory.
Opening the Timeline tab for session-v2-entity-history displays the Token Usage summary card (740 Prompt / 240 Completion / 980 Total Tokens), each turn in chronological order, and expandable tool calls such as lookup_order with its structured JSON input and output:
Timeline tab for a Schema 2.0.0 entity-owned session showing Token Usage (740 Prompt / 240 Completion / 980 Total Tokens) and expandable tool call inputs and outputs.
Switching to the Chat History tab surfaces the calling orchestration link (Orchestration: incident-triage-orch-01) alongside the full multi-turn conversation and tool execution results (lookup_order and expedite_replacement / call_expedite_9482):
Chat History tab surfacing the calling orchestration link alongside the full multi-turn conversation and tool execution results.
3. Inspecting a v2 Session with an External History Provider or Service-Managed Thread
When an external ChatHistoryProvider (ownerKind: "historyProvider"), a Foundry service-managed thread (ownerKind: "modelService"), or a GitHubCopilotAgent session (CurrentRequestOnly) owns the transcript, Schema 2.0.0 intentionally leaves data.conversationHistory empty ([]) so messages are not persisted twice. In the Agent Session View, the Dashboard hides the token usage card and shows No conversation history:
When an external ChatHistoryProvider or service-managed thread owns the transcript, conversationHistory in the entity remains empty and the Agent Session view cleanly displays No conversation history.
Clicking the Entities tab (dafx-v2-OrderSupportAgent:session-v2-external-history) lets you inspect the raw Schema 2.0.0 JSON envelope directly, including schemaVersion: "2.0.0", the sealed historyBinding ("ownerKind": "historyProvider", "providerKey": "sample-json-file-history.v1", "csharpFixedOwner": true), the serialized session continuation state ("session": { "stateBag": { "JsonFileChatHistoryProvider": { "historyId": "ext-history-session-9482", "persistedMessageCount": 18, "persistedBytes": 73728 } } }), completionReceipts, and terminalResults:
Inspecting the raw Schema 2.0.0 entity envelope in the Entities tab shows the sealed historyBinding, serialized session continuation keys, completionReceipts, and terminalResults.
Getting Started and Upgrading
You can install the latest packages for .NET and Python today:
.NET (NuGet)
# Self-hosted durable agents and workflows (Console, Containers, AKS)
dotnet add package Microsoft.Agents.AI.DurableTask
# Azure Functions (.NET isolated worker) hosting
dotnet add package Microsoft.Agents.AI.Hosting.AzureFunctions
Python (PyPI)
# Self-hosted durable agents and workflows (with optional Azure Blob payload offloading)
pip install "agent-framework-durabletask[azure-blob-payloads]"
# Azure Functions (Python v2) hosting
pip install "agent-framework-azurefunctions[azure-blob-payloads]"
Explore the source code, architecture documentation, and end-to-end samples in the microsoft/agent-framework-durable-extension [https://github.com/microsoft/agent-framework-durable-extension] repository on GitHub.
The post Engineering Durable AI Agents for Production: Design Decisions Behind the GA Release of the Durable Extension for Microsoft Agent Framework [https://devblogs.microsoft.com/agent-framework/engineering-durable-ai-agents-for-production-design-decisions-behind-ga/] appeared first on Microsoft Agent Framework [https://devblogs.microsoft.com/agent-framework].
