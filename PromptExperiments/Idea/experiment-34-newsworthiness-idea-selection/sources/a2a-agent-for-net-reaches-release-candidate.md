# A2A Agent for .NET Reaches Release Candidate

Official source: https://devblogs.microsoft.com/agent-framework/a2a-agent-for-net-reaches-release-candidate/
Publication date (official RSS UTC): 2026-12-08

You can now connect your .NET applications to remote agents built by other teams, partners, or vendors – on any framework, in any language – through an API that is ready to build on. The A2A Agent (Microsoft.Agents.AI.A2A) in Microsoft Agent Framework has reached Release Candidate. The API is feature-complete and we don’t expect significant changes before general availability (GA). Changes before GA will be limited to targeted fixes, such as security fixes, which in rare cases may affect behavior or the public API.
This follows our earlier post, A2A v1 is here: cross-platform agent communication in Microsoft Agent Framework for .NET [https://devblogs.microsoft.com/agent-framework/a2a-v1-is-here-cross-platform-agent-communication-in-microsoft-agent-framework-for-net/], which covered the move to version 1.0 of the A2A protocol.
What Release Candidate means for you
A release candidate is the last stage before general availability. For teams evaluating whether to build on the A2A Agent, it means:
A feature-complete API. The API has been reviewed, simplified, and aligned with the rest of Agent Framework.
A good time to adopt. We expect most code written against the release candidate to move to GA with little or no change.
A window for feedback. If something doesn’t fit your scenario, now is the best time to tell us – before the API is finalized.
The release candidate covers the client-side A2A Agent package (Microsoft.Agents.AI.A2A). The A2A hosting packages (Microsoft.Agents.AI.Hosting.A2A and Microsoft.Agents.AI.Hosting.A2A.AspNetCore) remain in preview.
Why this matters
Multi-agent systems rarely live inside one team or one technology stack. Your procurement assistant might need the legal team’s contract-review agent. Your support agent might need a billing agent owned by finance. Your research agent might need a document-analysis service built by another division in Python or Java.
The Agent2Agent (A2A) protocol [https://a2a-protocol.org/latest/] is an open standard for this kind of cross-agent communication. The A2A Agent lets you use any A2A-compliant remote agent as a regular AIAgent in your code. You call it with the same RunAsync and RunStreamingAsync methods you use for a local agent, and you can use it in the same workflows, tools, and sessions. You don’t write custom integration code for each partner, and you don’t rewrite anything if the remote agent later moves to another platform – as long as it stays A2A-compliant.
Connect to a remote A2A agent
Getting started takes one package and a few lines of code:
dotnet add package Microsoft.Agents.AI.A2A --prerelease
A2A agents publish an agent card – a JSON description of the agent’s name, capabilities, skills, and endpoints – at a standard well-known address (/.well-known/agent-card.json). Point A2ACardResolver at the agent’s host, and it fetches the card and creates an agent for you:
using A2A;
using Microsoft.Agents.AI;
// 1. Point the resolver at the remote agent's host.
A2ACardResolver agentCardResolver = new(new Uri("https://contract-review.contoso.com"));
// 2. Fetch the agent card and create an agent. Only accept the legal team's host.
string[] allowedHosts = ["contract-review.contoso.com"];
AIAgent contractReviewAgent = await agentCardResolver.GetAIAgentAsync(allowedHosts);
// 3. Call the remote agent like any other AIAgent.
AgentResponse response = await contractReviewAgent.RunAsync("What needs legal approval?");
Console.WriteLine(response);
In this example, the legal department runs a contract-review agent, and your procurement application connects to it. The code follows the A2A Agent Basic Usage sample [https://github.com/microsoft/agent-framework/tree/main/dotnet/samples/02-agents/A2A/A2AAgent_BasicUsage]. The remote agent could be built with Agent Framework, another SDK, or a different language entirely – your code doesn’t change.
The A2A Agent is secure by default. It only connects over https, and only to the hosts you list in allowedHosts, so a misconfigured or tampered agent card can’t send your requests – or the credentials they carry – to another server.
If you get agent cards from a central registry instead of the well-known address, convert the card directly:
// 1. Get the agent card from your registry.
AgentCard agentCard = await GetAgentCardFromRegistryAsync("contract-review");
// 2. Create an agent from the card. Only accept the legal team's host.
string[] allowedHosts = ["contract-review.contoso.com"];
AIAgent contractReviewAgent = agentCard.AsAIAgent(allowedHosts);
And if you already know the endpoint, create a client and convert it:
// 1. Create a client for the known endpoint.
A2AClient a2aClient = new(new Uri("https://contract-review.contoso.com"));
// 2. Create an agent from the client.
AIAgent contractReviewAgent = a2aClient.AsAIAgent();
What you can do with it
Connecting is the first step. The A2A Agent also supports the patterns you need to use remote agents in production applications.
Let your agent delegate to specialists
A common pattern is a main agent that answers the user and calls on specialist agents when it needs them. With AsAIFunction(), a remote A2A agent becomes a tool your main agent can call:
using A2A;
using Azure.AI.Projects;
using Azure.Identity;
using Microsoft.Agents.AI;
// 1. Connect to the legal team's contract-review agent.
A2ACardResolver agentCardResolver = new(new Uri("https://contract-review.contoso.com"));
AgentCard agentCard = await agentCardResolver.GetAgentCardAsync();
string[] allowedHosts = ["contract-review.contoso.com"];
AIAgent contractReviewAgent = agentCard.AsAIAgent(allowedHosts);
// 2. Create a procurement agent that can call the contract-review agent as a tool.
AIAgent procurementAgent = new AIProjectClient(new Uri(endpoint), new DefaultAzureCredential())
.AsAIAgent(
model: model,
instructions: "Answer procurement questions. Consult legal on contract terms.",
tools: [contractReviewAgent.AsAIFunction()]
);
// 3. Ask a question. The procurement agent calls legal when it needs to.
Console.WriteLine(await procurementAgent.RunAsync("Can we renew the Fabrikam contract?"));
Here, the procurement assistant handles the request and calls the legal team’s contract-review agent when it needs a legal opinion. The same pattern lets an employee help desk route payroll questions to HR’s agent and hardware requests to IT’s agent, while each team keeps ownership of its own agent. See the A2A Agent as a Function Tool sample [https://github.com/microsoft/agent-framework/tree/main/dotnet/samples/02-agents/A2A/A2AAgent_AsFunctionTool].
Agent cards can also advertise skills – named capabilities with descriptions, tags, and examples. The A2A Agent Skills sample [https://github.com/microsoft/agent-framework/tree/main/dotnet/samples/02-agents/A2A/A2AAgent_Skills] shows how to expose each advertised skill as its own tool, which gives the model clearer choices when one remote agent offers several capabilities.
Keep multi-turn conversations going
Conversations often take more than one message. Create a session and reuse it, and the A2A Agent keeps track of the remote conversation and task for you:
// 1. Create a session to keep track of the conversation.
AgentSession session = await contractReviewAgent.CreateSessionAsync();
// 2. Reuse the session so the second message builds on the first.
Console.WriteLine(await contractReviewAgent.RunAsync("Review Fabrikam's contract.", session));
Console.WriteLine(await contractReviewAgent.RunAsync("Focus on data protection.", session));
If the remote agent asks for more information (for example, “Which version of the agreement?”), your next RunAsync call on the same session continues that task. You can serialize the session and restore it later, so a conversation can survive an app restart or move between services.
Handle long-running work
Some tasks – a detailed report, a batch analysis, a multi-step approval – take minutes, not seconds. Instead of holding a connection open, ask the remote agent to return right away and check back later:
// 1. Create a session to track the remote task.
AgentSession session = await contractReviewAgent.CreateSessionAsync();
// 2. Let the remote agent respond before the task is complete.
AgentRunOptions options = new() { AllowBackgroundResponses = true };
// 3. Start the task.
AgentResponse response = await contractReviewAgent.RunAsync("Audit Q3 invoices.", session, options);
// 4. Poll with the continuation token until the task is complete.
while (response.ContinuationToken is { } token)
{
await Task.Delay(TimeSpan.FromSeconds(2));
response = await contractReviewAgent.RunAsync(
session,
options: new AgentRunOptions { ContinuationToken = token });
}
// 5. Print the final result.
Console.WriteLine(response);
The continuation token is a small value that identifies the remote task, so you can poll for it later. See the Polling for Task Completion sample [https://github.com/microsoft/agent-framework/tree/main/dotnet/samples/02-agents/A2A/A2AAgent_PollingForTaskCompletion].
What changed on the way to Release Candidate
If you’ve used the preview, here’s what changed ahead of the release candidate:
gRPC protocol support. In addition to HTTP+JSON and JSON-RPC, the A2A Agent can now connect to remote agents over gRPC using the A2A SDK’s optional A2A.Grpc package. Register the gRPC binding once at startup, then select it with PreferredBindings when the agent card advertises a gRPC interface. Applications that don’t need gRPC don’t take on its dependencies. See the Protocol Selection sample [https://github.com/microsoft/agent-framework/tree/main/dotnet/samples/02-agents/A2A/A2AAgent_ProtocolSelection].
Simpler agent creation. Identity settings (Id, Name, Description) now go through a single optional A2AAgentOptions parameter instead of separate overloads. Values you don’t set fall back to the agent card.
Consistent naming and return types. Extension methods are aligned with the rest of Agent Framework and return the concrete A2AAgent type, so you can reach A2A-specific members without casting.
Task status messages preserved. Messages the remote agent attaches to task status updates now appear in the agent response.
Agent card URL validation (breaking). GetAIAgentAsync and AsAIAgent now require allowedHosts, and agents served over http need the AllowAgentCardHostsInsecureHttp option.
Summary
The A2A Agent gives your .NET applications a standard way to work with agents you don’t own – from another team, a partner, or a vendor – using the same AIAgent model you already use for local agents. With the release candidate, the API is feature-complete, so you can start building multi-agent solutions now and expect them to carry over to GA with minimal changes. Try it, and tell us what you need before GA.
Get started – A2A Agent documentation on Microsoft Learn [https://learn.microsoft.com/en-us/agent-framework/agents/providers/agent-to-agent?pivots=programming-language-csharp]
Samples – A2A Agent samples on GitHub [https://github.com/microsoft/agent-framework/tree/main/dotnet/samples/02-agents/A2A] · A2A client and server end-to-end sample [https://github.com/microsoft/agent-framework/tree/main/dotnet/samples/05-end-to-end/A2AClientServer]
Package – Microsoft.Agents.AI.A2A on NuGet [https://www.nuget.org/packages/Microsoft.Agents.AI.A2A]
Host your own agent – Host agents with A2A [https://learn.microsoft.com/en-us/agent-framework/hosting/agent-to-agent]
Background – A2A v1 is here: cross-platform agent communication in Microsoft Agent Framework for .NET [https://devblogs.microsoft.com/agent-framework/a2a-v1-is-here-cross-platform-agent-communication-in-microsoft-agent-framework-for-net/] · A2A protocol specification [https://a2a-protocol.org/latest/]
Engage – GitHub Discussions [https://github.com/microsoft/agent-framework/discussions] – share feedback, ask questions, and connect with the community
Signal value – If Agent Framework is useful to you, give us a  on GitHub [https://github.com/microsoft/agent-framework]
The post A2A Agent for .NET Reaches Release Candidate [https://devblogs.microsoft.com/agent-framework/a2a-agent-for-net-reaches-release-candidate/] appeared first on Microsoft Agent Framework [https://devblogs.microsoft.com/agent-framework].
