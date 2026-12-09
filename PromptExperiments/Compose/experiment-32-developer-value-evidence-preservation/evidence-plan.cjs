// Candidate definitions fixed before any trial Article generation.
// Quote markers resolve to exact archived source lines at preparation.
module.exports={
  document:[
    ['V2','There’s no single best provider','PdfPig reads existing PDF text, while a vision model can read scans and images and its output should be reviewed.','Make the provider choice concrete.','Review vision output; provider capabilities differ.',3],
    ['V3','Don’t want to install anything?','The announcement’s samples repository can be opened in GitHub Codespaces with a .NET 11 dev container.','Offer a starter environment.','Documented only, no runtime check.',1],
    ['V7','There’s no single best provider','With a hosted provider, including a hosted vision model, the document leaves the developer’s machine.','Make the local-versus-hosted decision consequential.','Applies to hosted providers.',1]],
  'visual-studio':[
    ['V1','Large pull requests can mix','', 'Grouping with summaries is already the central capability.','Do not promise speed or quality.',0,'intact'],
    ['V3','The new Copilot Chat is now','', 'Stable Channel invitation is generic and is not a feature-specific entry point.','Eligibility cannot be inferred.',0,'absent']],
  nuget:[
    ['V3','On the NuGet.org upload page','On the NuGet.org upload page, choose staging under Publishing Mode.','Connect preparation to a specific starting point.','Website upload path only.',1],
    ['V7','Staging does not provide a private restore feed','Use a local or private feed for testing before staging; NuGet.org staging itself offers no private restore feed, even to the owner.','Clarify where a maintainer actually tests packages.','Distinct from validation and post-promotion restore.',2],
    ['V4','Staging is opt-in.','', 'Existing publish workflows continuing is secondary to the testing and upload choices.','Opt-in.',0,'absent']],
  durable:[
    ['V3','The Durable Task extension brings that execution model','The Durable Extension documentation points developers toward setup, and the announcement links runnable samples for .NET and Python.','Give SDK developers a way to explore the architecture.','Examples are documentation-verified.',2],
    ['V7','If a failure happens after a tool created','', 'Tool idempotency is useful but would expand the baseline’s tightly bounded technical behavior.','Failure before turn completion differs from retry of a durably completed turn.',0,'absent']],
  'builder-skills':[
    ['V2','We have added installable','The guidance covers choosing patterns and wiring tools, sessions, workflows, and hosting.','Expose concrete framework tasks hidden behind generic setup.','Guidance only, no measured effect.',1,'partial'],
    ['V3',['Use a coding agent that supports','gh skill install microsoft/agent-framework agent-framework-builder-dotnet@main','gh skill install microsoft/agent-framework agent-framework-builder-python@main','Both examples use main'],'The announcement’s GitHub CLI examples are `gh skill install microsoft/agent-framework agent-framework-builder-dotnet@main` for .NET and `gh skill install microsoft/agent-framework agent-framework-builder-python@main` for Python; developers can pin a tag or commit for reproducible guidance.','Offer one documented installation route for either language.','Agent Skills support still required; commands documentation-verified only.',3],
    ['V7','These are development-time skills','The skills are development-time guidance for the coding assistant and are not loaded by the shipped application.','Clarify where the skills operate.','Application SDK packages and model credentials still required.',1],
    ['V4','Use a coding agent that supports','', 'Agent Skills support is already explicit.','No universal client compatibility.',0,'intact'],
    ['V4','Choose one installer, and check','', 'Installer-specific support is useful but the source delegates the client list and only one route was selected.','Check installer docs; no client names inferred.',0,'partial'],
    ['V6',['Add an Agent Framework support assistant','Use our model provider, isolate conversations'], '', 'The prompt example is optional and competes with the three more general units.','Illustrative instruction, not a result.',0,'absent'],
    ['V7','They give coding agents Microsoft-maintained','', 'Baseline already forbids performance and delivery implications.','The source provides no comparative benchmark.',0,'intact']],
  'cosmos-memory':[
    ['V3','Today we’re taking the next step','The preview provider ships in the Python package agent-framework-azure-cosmos-memory.','Identify the package to inspect.','Python preview in source snapshot.',1],
    ['V6','You can find the complete, runnable version','The announcement points to interactive_chat.py in the package’s sample directory.','Make the already-described walkthrough findable.','Documentation only, sample not run.',1,'partial'],
    ['V4','Authentication is via','', 'Baseline already lists the sample services and credential class.','Local sign-in and managed identity are sample alternatives.',0,'partial']],
  union:[
    ['V1','C# 15 is the default language version','', 'Declared case types, conversions, and switch-expression checking are already in A.','Specific to switch expressions.',0,'intact'],
    ['V3','Other additions include extension indexers','', 'Announcement directs readers to requirements for a separate preview topic, not a union quickstart.','Avoid importing other language features.',0,'absent']],
  maui:[
    ['V2','One practical benefit you get immediately','The announcement describes using dotnet-trace and dotnet-counters on an Android device and in the iOS/Mac Catalyst workflow.','Give app validators concrete diagnostic tools.','No claim that dotnet-dump is supported.',1],
    ['V7','Blazor WebAssembly is not affected','', 'Baseline retains the Mono exception.','Keep the platform boundary intact.',0,'intact']],
  arm64:[
    ['V4','Native dependencies that do not provide','One blocker to look for is a native dependency with no Arm64 binary.','Give developers a recognizable compatibility problem.','Assessment does not establish runtime compatibility.',1],
    ['V3',['Select the upgrade agent from the agent picker','Select the .NET Arm64 migration scenario'],'To start, select the upgrade agent in the agent picker, ask to migrate the application to Windows Arm64, and select the .NET Arm64 migration scenario when prompted.','Make the documented workflow discoverable.','Source workflow only; no migration performed.',3],
    ['V7','This scenario focuses on portability','The scenario focuses on portability and correctness; Arm64-specific performance tuning is outside its scope.','Preempt an inflated payoff.','No performance guarantee.',1]],
  'foundry-eval':[
    ['V1','Insights clusters production traces','', 'Whole-conversation scoring is already the central capability.','Keep distinct from Insights.',0,'intact'],
    ['V3','Insights clusters production traces','', 'The adjacent live-traffic and scheduled features are not a specific multi-turn setup sequence.','Do not combine distinct features.',0,'absent']],
  devops:[
    ['V4','GitHub Enterprise Cloud licenses already','Organizations without GitHub Enterprise Cloud can purchase a standalone GitHub Copilot license for use on supported surfaces, including this integration.','Give teams a specific route to check eligibility.','Source-date licensing; preview status unchanged.',1],
    ['V3','Try the GitHub Copilot app with Azure Repos','', 'Turning on the extension and starting a session are already explicit.','Preview.',0,'intact']],
  a2a:[
    ['V3','dotnet add package Microsoft.Agents.AI.A2A','The announcement’s documented installation step is `dotnet add package Microsoft.Agents.AI.A2A --prerelease`.','Identify the exact client package and prerelease flag.','Documentation only, command not run.',1],
    ['V1','The Agent2Agent (A2A) protocol','An A2A-compliant remote agent can be called via the same RunAsync and RunStreamingAsync methods as a local AIAgent.','Make the existing API integration story concrete.','Remote agent must be A2A-compliant.',1,'partial'],
    ['V4','The release candidate covers','', 'The client versus hosting availability split already survives.','Hosting packages preview.',0,'intact'],
    ['V6','In this example, the legal department','', 'The sample scenario is useful but the API route and command are smaller additions.','Illustrative scenario, not an outcome.',0,'absent']]
};

