# Azure SDK Release (November 2026)

Official source: https://devblogs.microsoft.com/azure-sdk/azure-sdk-release-november-2026/
Publication date (official RSS UTC): 2026-12-01

Thank you for your interest in the new Azure SDKs! We release new features, improvements, and bug fixes every month. Subscribe to our Azure SDK Blog RSS Feed [https://devblogs.microsoft.com/azure-sdk/feed/] to get notified when a new release is available.
You can find links to packages, code, and docs on our Azure SDK Releases page [https://aka.ms/azsdk/releases].
This roundup also includes initial JavaScript provisioning releases that weren’t covered in October’s post.
Release highlights
Azure Core 1.64.0 for .NET [https://www.nuget.org/packages/Azure.Core/1.64.0]
AKS identity binding support in WorkloadIdentityCredential is now generally available. The WorkloadIdentityCredentialOptions.IsAzureProxyEnabled option no longer requires suppressing experimental diagnostic AZID0002. Identity binding remains opt-in and requires constructing WorkloadIdentityCredential directly; it isn’t supported by DefaultAzureCredential or ManagedIdentityCredential. This release also fixes CA certificate reloads for an already-used Kubernetes token proxy so subsequent requests use the updated trust configuration.
Identity 1.27.0 for Python [https://pypi.org/project/azure-identity/1.27.0/]
Python applications can enable AKS identity binding by constructing WorkloadIdentityCredential with enable_azure_proxy=True. The AKS proxy handles federated identity credential exchanges on behalf of pods, addressing the per-managed-identity limit on federated identity credentials; this mode isn’t supported through DefaultAzureCredential. The release also fixes Azure Developer CLI error parsing, persistent token cache isolation on macOS, and safe token reuse between asynchronous OnBehalfOfCredential instances with the same user assertion. Identity 1.19.0 for Java [https://central.sonatype.com/artifact/com.azure/azure-identity/1.19.0] adds WorkloadIdentityCredentialBuilder.enableAzureProxy() and improves proxy certificate validation, CA rotation, and transport error handling.
AI Projects 2.10.0 for Python [https://pypi.org/project/azure-ai-projects/2.10.0/]
AI Projects adds optional soundscapes for Voice Agents, input-transcript profanity filtering, and Azure Speech streaming transcription for cascaded text-model conversations. Streaming transcription requires an explicit language and isn’t supported with realtime speech-to-speech models. Hosted text agents can declare the VOICE_CONVERSATION_ENGINE endpoint protocol to serve as Voice Agent conversation engines, while HostedAgentDefinition.enable_memory_snapshot lets hosted-agent sessions start from a snapshot of the initialized process. The release also fixes tracing of valid zero-valued sampling settings and exposes the service-required max_samples setting for simulation-seed data generation.
Initial stable releases
Management Libraries for .NET
Resource Management – Resilience Management 1.0.0 [https://www.nuget.org/packages/Azure.ResourceManager.ResilienceManagement/1.0.0]
Resource Management – Cloud Health 1.0.0 [https://www.nuget.org/packages/Azure.ResourceManager.CloudHealth/1.0.0]
Resource Management – Edge Actions 1.0.0 [https://www.nuget.org/packages/Azure.ResourceManager.EdgeActions/1.0.0]
Resource Management – Relationships 1.0.0 [https://www.nuget.org/packages/Azure.ResourceManager.Relationships/1.0.0]
Provisioning Library for .NET
Provisioning – Container Service 1.0.0 [https://www.nuget.org/packages/Azure.Provisioning.ContainerService/1.0.0]
Management Libraries for Java
Resource Management – Commvault ContentStore 1.0.0 [https://central.sonatype.com/artifact/com.azure.resourcemanager/azure-resourcemanager-commvaultcontentstore/1.0.0]
Resource Management – Edge Actions 1.0.0 [https://central.sonatype.com/artifact/com.azure.resourcemanager/azure-resourcemanager-edgeactions/1.0.0]
Resource Management – Cloud Health 1.0.0 [https://central.sonatype.com/artifact/com.azure.resourcemanager/azure-resourcemanager-cloudhealth/1.0.0]
Resource Management – Red Hat OpenShift HCP 1.0.0 [https://central.sonatype.com/artifact/com.azure.resourcemanager/azure-resourcemanager-redhatopenshifthcp/1.0.0]
Management Libraries for JavaScript
Resource Management – Commvault ContentStore 1.0.0 [https://www.npmjs.com/package/@azure/arm-commvaultcontentstore/v/1.0.0]
Resource Management – Cloud Health 1.0.0 [https://www.npmjs.com/package/@azure/arm-cloudhealth/v/1.0.0]
Resource Management – Edge Actions 1.0.0 [https://www.npmjs.com/package/@azure/arm-edgeactions/v/1.0.0]
Resource Management – Red Hat OpenShift HCP 1.0.0 [https://www.npmjs.com/package/@azure/arm-redhatopenshifthcp/v/1.0.0]
Management Libraries for Python
Resource Management – Resilience Management 1.0.0 [https://pypi.org/project/azure-mgmt-resiliencemanagement/1.0.0/]
Resource Management – Commvault ContentStore 1.0.0 [https://pypi.org/project/azure-mgmt-commvaultcontentstore/1.0.0/]
Resource Management – Cloud Health 1.0.0 [https://pypi.org/project/azure-mgmt-cloudhealth/1.0.0/]
Resource Management – Edge Actions 1.0.0 [https://pypi.org/project/azure-mgmt-edgeactions/1.0.0/]
Resource Management – Red Hat OpenShift HCP 1.0.0 [https://pypi.org/project/azure-mgmt-redhatopenshifthcp/1.0.0/]
Management Libraries for Go
Resource Management – Commvault ContentStore 1.0.0 [https://pkg.go.dev/github.com/Azure/azure-sdk-for-go/sdk/resourcemanager/commvaultcontentstore/armcommvaultcontentstore@v1.0.0]
Resource Management – Cloud Health 1.0.0 [https://pkg.go.dev/github.com/Azure/azure-sdk-for-go/sdk/resourcemanager/cloudhealth/armcloudhealth@v1.0.0]
Resource Management – Edge Actions 1.0.0 [https://pkg.go.dev/github.com/Azure/azure-sdk-for-go/sdk/resourcemanager/edgeactions/armedgeactions@v1.0.0]
Resource Management – Red Hat OpenShift HCP 1.0.0 [https://pkg.go.dev/github.com/Azure/azure-sdk-for-go/sdk/resourcemanager/redhatopenshifthcp/armredhatopenshifthcp@v1.0.0]
Initial beta releases
Client Library for .NET
AI Agent Server – Activity 1.0.0-beta.1 [https://www.nuget.org/packages/Azure.AI.AgentServer.Activity/1.0.0-beta.1]
Management Libraries for .NET
Resource Management – Platform Validation 1.0.0-beta.1 [https://www.nuget.org/packages/Azure.ResourceManager.PlatformValidation/1.0.0-beta.1]
Resource Management – Compute Workload Manager 1.0.0-beta.1 [https://www.nuget.org/packages/Azure.ResourceManager.Compute.WorkloadManager/1.0.0-beta.1]
Resource Management – Private Traffic Manager 1.0.0-beta.1 [https://www.nuget.org/packages/Azure.ResourceManager.PrivateTrafficManager/1.0.0-beta.1]
Resource Management – AI Infrastructure Optimization 1.0.0-beta.1 [https://www.nuget.org/packages/Azure.ResourceManager.AIInfraOptimization/1.0.0-beta.1]
Provisioning Libraries for .NET
Provisioning – Certificate Registration 1.0.0-beta.1 [https://www.nuget.org/packages/Azure.Provisioning.CertificateRegistration/1.0.0-beta.1]
Provisioning – App Network 1.0.0-beta.1 [https://www.nuget.org/packages/Azure.Provisioning.AppNetwork/1.0.0-beta.1]
Provisioning – Sphere 1.0.0-beta.1 [https://www.nuget.org/packages/Azure.Provisioning.Sphere/1.0.0-beta.1]
Provisioning – API Center 1.0.0-beta.1 [https://www.nuget.org/packages/Azure.Provisioning.ApiCenter/1.0.0-beta.1]
Provisioning – Agriculture Platform 1.0.0-beta.1 [https://www.nuget.org/packages/Azure.Provisioning.AgriculturePlatform/1.0.0-beta.1]
Provisioning – Site Manager 1.0.0-beta.1 [https://www.nuget.org/packages/Azure.Provisioning.SiteManager/1.0.0-beta.1]
Provisioning – Health Bot 1.0.0-beta.1 [https://www.nuget.org/packages/Azure.Provisioning.HealthBot/1.0.0-beta.1]
Provisioning – Serial Console 1.0.0-beta.1 [https://www.nuget.org/packages/Azure.Provisioning.SerialConsole/1.0.0-beta.1]
Provisioning – Storage Actions 1.0.0-beta.1 [https://www.nuget.org/packages/Azure.Provisioning.StorageActions/1.0.0-beta.1]
Provisioning – Service Groups 1.0.0-beta.1 [https://www.nuget.org/packages/Azure.Provisioning.ServiceGroups/1.0.0-beta.1]
Provisioning – Relationships 1.0.0-beta.1 [https://www.nuget.org/packages/Azure.Provisioning.Relationships/1.0.0-beta.1]
Provisioning – Self Help 1.0.0-beta.1 [https://www.nuget.org/packages/Azure.Provisioning.SelfHelp/1.0.0-beta.1]
Provisioning – Qumulo 1.0.0-beta.1 [https://www.nuget.org/packages/Azure.Provisioning.Qumulo/1.0.0-beta.1]
Provisioning – Secrets Store Extension 1.0.0-beta.1 [https://www.nuget.org/packages/Azure.Provisioning.SecretsStoreExtension/1.0.0-beta.1]
Provisioning – Resource Connector 1.0.0-beta.1 [https://www.nuget.org/packages/Azure.Provisioning.ResourceConnector/1.0.0-beta.1]
Management Libraries for Java
Resource Management – Azure Data Transfer 1.0.0-beta.1 [https://central.sonatype.com/artifact/com.azure.resourcemanager/azure-resourcemanager-datatransfer/1.0.0-beta.1]
Resource Management – AI Infrastructure Optimization 1.0.0-beta.1 [https://central.sonatype.com/artifact/com.azure.resourcemanager/azure-resourcemanager-aiinfraoptimization/1.0.0-beta.1]
Resource Management – Edge Operator 1.0.0-beta.1 [https://central.sonatype.com/artifact/com.azure.resourcemanager/azure-resourcemanager-edgeoperator/1.0.0-beta.1]
Resource Management – Kore AI Agent Platform 1.0.0-beta.1 [https://central.sonatype.com/artifact/com.azure.resourcemanager/azure-resourcemanager-koreaiartemis/1.0.0-beta.1]
Management Libraries for JavaScript
Resource Management – Edge Operator 1.0.0-beta.1 [https://www.npmjs.com/package/@azure/arm-edgeoperator/v/1.0.0-beta.1]
Resource Management – AI Gateway 1.0.0-beta.1 [https://www.npmjs.com/package/@azure/arm-aigateway/v/1.0.0-beta.1]
Resource Management – Kore AI Agent Platform 1.0.0-beta.1 [https://www.npmjs.com/package/@azure/arm-koreaiartemis/v/1.0.0-beta.1]
Resource Management – AI Infrastructure Optimization 1.0.0-beta.1 [https://www.npmjs.com/package/@azure/arm-aiinfraoptimization/v/1.0.0-beta.1]
Provisioning Libraries for JavaScript
Provisioning – Application Insights 1.0.0-beta.1 [https://www.npmjs.com/package/@azure/provisioning-appinsights/v/1.0.0-beta.1]
Provisioning – Cognitive Services 1.0.0-beta.1 [https://www.npmjs.com/package/@azure/provisioning-cognitiveservices/v/1.0.0-beta.1]
Provisioning – Container Registry 1.0.0-beta.1 [https://www.npmjs.com/package/@azure/provisioning-containerregistry/v/1.0.0-beta.1]
Provisioning – Cosmos DB 1.0.0-beta.1 [https://www.npmjs.com/package/@azure/provisioning-cosmosdb/v/1.0.0-beta.1]
Provisioning – Event Hubs 1.0.0-beta.1 [https://www.npmjs.com/package/@azure/provisioning-eventhub/v/1.0.0-beta.1]
Provisioning – Operational Insights 1.0.0-beta.1 [https://www.npmjs.com/package/@azure/provisioning-operationalinsights/v/1.0.0-beta.1]
Provisioning – Search 1.0.0-beta.1 [https://www.npmjs.com/package/@azure/provisioning-search/v/1.0.0-beta.1]
Provisioning – Service Bus 1.0.0-beta.1 [https://www.npmjs.com/package/@azure/provisioning-servicebus/v/1.0.0-beta.1]
Provisioning – SQL 1.0.0-beta.1 [https://www.npmjs.com/package/@azure/provisioning-sql/v/1.0.0-beta.1]
Provisioning – Storage 1.0.0-beta.1 [https://www.npmjs.com/package/@azure/provisioning-storage/v/1.0.0-beta.1]
Provisioning – Web PubSub 1.0.0-beta.1 [https://www.npmjs.com/package/@azure/provisioning-webpubsub/v/1.0.0-beta.1]
Management Libraries for Python
Resource Management – AI Gateway 1.0.0b1 [https://pypi.org/project/azure-mgmt-aigateway/1.0.0b1/]
Resource Management – Edge Operator 1.0.0b1 [https://pypi.org/project/azure-mgmt-edgeoperator/1.0.0b1/]
Resource Management – AI Infrastructure Optimization 1.0.0b1 [https://pypi.org/project/azure-mgmt-aiinfraoptimization/1.0.0b1/]
Management Libraries for Go
Resource Management – Compute Workload Manager 0.1.0 [https://pkg.go.dev/github.com/Azure/azure-sdk-for-go/sdk/resourcemanager/compute/armworkloadmanager@v0.1.0]
Resource Management – Secrets Store Extension 0.1.0 [https://pkg.go.dev/github.com/Azure/azure-sdk-for-go/sdk/resourcemanager/secretsstoreextension/armsecretsstoreextension@v0.1.0]
Resource Management – Edge Operator 0.1.0 [https://pkg.go.dev/github.com/Azure/azure-sdk-for-go/sdk/resourcemanager/edgeoperator/armedgeoperator@v0.1.0]
Resource Management – Azure Data Transfer 0.1.0 [https://pkg.go.dev/github.com/Azure/azure-sdk-for-go/sdk/resourcemanager/datatransfer/armdatatransfer@v0.1.0]
Resource Management – AI Gateway 0.1.0 [https://pkg.go.dev/github.com/Azure/azure-sdk-for-go/sdk/resourcemanager/aigateway/armaigateway@v0.1.0]
Resource Management – Private Traffic Manager 0.1.0 [https://pkg.go.dev/github.com/Azure/azure-sdk-for-go/sdk/resourcemanager/privatetrafficmanager/armprivatetrafficmanager@v0.1.0]
Resource Management – AI Infrastructure Optimization 0.1.0 [https://pkg.go.dev/github.com/Azure/azure-sdk-for-go/sdk/resourcemanager/aiinfraoptimization/armaiinfraoptimization@v0.1.0]
Release notes
All languages [https://azure.github.io/azure-sdk/releases/2026-11/index.html]
.NET [https://azure.github.io/azure-sdk/releases/2026-11/dotnet.html]
Java [https://azure.github.io/azure-sdk/releases/2026-11/java.html]
JavaScript/TypeScript [https://azure.github.io/azure-sdk/releases/2026-11/js.html]
Python [https://azure.github.io/azure-sdk/releases/2026-11/python.html]
Go [https://azure.github.io/azure-sdk/releases/2026-11/go.html]
Rust [https://azure.github.io/azure-sdk/releases/2026-11/rust.html]
C++ [https://azure.github.io/azure-sdk/releases/2026-11/cpp.html]
The post Azure SDK Release (November 2026) [https://devblogs.microsoft.com/azure-sdk/azure-sdk-release-november-2026/] appeared first on Azure SDK Blog [https://devblogs.microsoft.com/azure-sdk].
