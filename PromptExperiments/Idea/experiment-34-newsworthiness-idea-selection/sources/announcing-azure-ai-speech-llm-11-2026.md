# Announcing Azure Speech LLM 11-2026: 103 Languages Across 166 Locales

Official source: https://devblogs.microsoft.com/foundry/announcing-azure-ai-speech-llm-11-2026/
Publication date (official RSS UTC): 2026-12-07

Announcing Azure Speech LLM 11-2026: 103 Languages Across 166 Locales
Expand global coverage with multilingual transcription across more than 100 languages in a single model. The latest release of LLM Speech 11-2026 more than doubles Azure LLM Speech language coverage, from 50 languages in 09-2026 to 103 languages across 166 locales. It adds more than 50 languages across Africa, Central and South Asia, the Pacific, and Europe, while improving accuracy on mixed-language audio, noisy audio, and entities. See the full language and locale support list [https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=stt].
One model also means less to build and maintain. Every language goes through the same endpoint and request format, and the model handles conversations that switch languages mid-sentence in a single request. Supporting a new market no longer means building a new integration.
Azure LLM Speech is available through enhanced mode on the fast transcription API. Model releases are service-managed and roll out automatically, so existing LLM Speech integrations move to 11-2026 with no code changes. This release builds on the language expansion and speed gains introduced in LLM Speech 09-2026 [https://devblogs.microsoft.com/foundry/announcing-azure-ai-speech-llm-09-2026/].
Try it in the Foundry playground [https://ai.azure.com/?cid=learnDocs] (Azure Speech, Speech to text), or see REST API and SDK options in the LLM Speech documentation [https://learn.microsoft.com/en-us/azure/ai-services/speech-service/llm-speech].
Advancements with this release
More than twice the language coverage
LLM Speech 11-2026 now supports 103 languages and 166 locales, more than any other transcription option on the fast transcription API. New languages include several that are new to Azure Speech altogether, such as Hausa, Yoruba, Tajik, Turkmen, Malagasy, Fijian, and Tok Pisin.
Customers in education, the public sector, and global contact centers can bring long-tail languages into the same transcription workflow they already use for English, Spanish, or Hindi. See language and locale support [https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=stt] for the full list.
Faster processing
Alongside the new model, we continue to optimize the runtime that serves LLM Speech. LLM Speech 11-2026 transcribes audio at 156x RTF (real-time factor, or throughput efficiency) on the fast transcription API. A 10-minute recording takes about 4 seconds, as measured on the Artificial Analysis speech-to-text leaderboard [https://artificialanalysis.ai/speech-to-text/non-streaming]. Meeting notes, captions, voicemail, and other time-sensitive workloads get results sooner.
Multilingual transcription for real conversations
LLM Speech uses multilingual mode by default. When a file contains more than one supported language, omit the locales field and the model detects the languages in your audio automatically. A locale hint is useful for audio that is genuinely in one language, not as a way to force recognition of a mixed-language conversation.
Call the REST API with cURL
Send the audio file and request properties as multipart/form-data to the transcriptions endpoint:
curl --location 'https://<YourResourceName>.cognitiveservices.azure.com/speechtotext/transcriptions:transcribe?api-version=2025-10-15' \
--header 'Content-Type: multipart/form-data' \
--header 'Ocp-Apim-Subscription-Key: <YourSpeechResourceKey>' \
--form 'audio=@"YourAudioFile.wav"' \
--form 'definition={
"enhancedMode": {
"enabled": true,
"task": "transcribe"
},
"diarization": {
"maxSpeakers": 2,
"enabled": true
},
"phraseList": {
"phrases": ["Contoso", "Fabrikam"]
},
"profanityFilterMode": "Masked"
}'
In your POST request to the transcriptions endpoint, use the multipart/form-data content type with the audio file and the request body properties. You can combine enhanced mode with other fast transcription options, such as diarization, phrase lists, locale hints, profanity filtering, and channels [https://learn.microsoft.com/en-us/azure/ai-services/speech-service/fast-transcription-create].
Availability
LLM Speech 11-2026 is available through the fast transcription API (enhanced mode) in all regions where LLM Speech is offered.
What’s next
We are continuing to invest in LLM Speech with service support for passing multiple locale hints in one request, additional languages in the next model update, and bringing 11-2026 language coverage to real-time multilingual transcription.
Get started
The LLM Speech 11-2026 release is the latest step in our ongoing investment to make speech AI more accurate, multilingual, and efficient. No customer action is required; this update is deployed automatically on the service side. Try it by using the REST API, SDK, or Foundry playground (Azure Speech, Speech to text). Explore the docs:
LLM Speech overview [https://learn.microsoft.com/en-us/azure/ai-services/speech-service/llm-speech]
Use the fast transcription API [https://learn.microsoft.com/en-us/azure/ai-services/speech-service/fast-transcription-create]
API migration and request configuration [https://learn.microsoft.com/en-us/azure/ai-services/speech-service/migrate-2025-10-15]
The post Announcing Azure Speech LLM 11-2026: 103 Languages Across 166 Locales [https://devblogs.microsoft.com/foundry/announcing-azure-ai-speech-llm-11-2026/] appeared first on Microsoft Foundry Blog [https://devblogs.microsoft.com/foundry].
