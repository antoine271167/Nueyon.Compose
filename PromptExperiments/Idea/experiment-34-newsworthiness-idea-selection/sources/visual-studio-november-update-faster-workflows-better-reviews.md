# Visual Studio November Update – Faster Workflows, Better Reviews

Official source: https://devblogs.microsoft.com/visualstudio/visual-studio-november-update-faster-workflows-better-reviews/
Publication date (official RSS UTC): 2026-11-24

Long waits have a way of breaking concentration. Visual Studio now does less repeated work when you open or close large solutions, launch designers and dialogs, and refresh source-control status. In Open Folder, you can also restore MSBuild dependencies without opening a solution first.
The new Copilot Chat is now on by default for eligible accounts. It handles long sessions more smoothly, accepts files dragged directly into a prompt, keeps conversations in their own tabs, and remembers your conversation mode and tool permissions for each session. Copilot also helps when it’s time to review: Change Groups organizes large pull requests into focused groups with summaries and review guidance, so you can see the structure before opening every file. In the CSS editor, color swatches show stylesheet colors as you edit. Get the Visual Studio 2026 Stable Channel [https://visualstudio.microsoft.com/downloads] and let us know where these changes help you most.
A More Responsive Visual Studio
Visual Studio now does less redundant work when large solutions load and close. Reusing project-directory information when refreshing C++ comment tasks reduced the measured Parse Solution phase by about 20% for Chromium and 9% for Unreal Engine in the PR’s test scenarios. These figures measure that phase only, not total solution-load time. Separately, Visual Studio removes an unused telemetry query during solution opening.
When you close a large solution, Visual Studio no longer rescans every open document for each project and cuts down on repeated file-watch cleanup. Solution Explorer source-control icon refreshes now run in bounded batches, giving the UI time to render in between. Legacy diagnostic providers also do less work when refreshing large Error List result sets.
When you open Add New Item, Visual Studio loads template registrations for the current project family first instead of initializing every registered project type. You keep the same template choices and project-switching behavior. Windows Forms and UWP XAML designers also avoid repeating some setup work. These changes target Windows Forms designer setup overhead, not your form’s initialization code, and UWP XAML designer startup, not every XAML project type.
Restore MSBuild Dependencies in Open Folder
Working from a folder doesn’t mean you have to open a solution before restoring dependencies. In Open Folder, right-click a supported solution or project file and select Restore to run the MSBuild Restore target through the existing folder build-action workflow.
If the project belongs to a discovered solution, Visual Studio keeps restore in that solution’s targeting context. The command doesn’t apply to CMake or other build providers, and it excludes C++ .vcxproj files.
Your browser does not support video playback.
A More Capable Copilot Chat
Copilot Chat in Visual Studio just got a new engine [https://devblogs.microsoft.com/visualstudio/copilot-in-visual-studio-just-got-a-major-upgrade/]. Starting with Visual Studio 2026 version 18.12, it runs on the Microsoft Copilot SDK developed by GitHub, the same technology powering GitHub Copilot CLI, the GitHub Copilot app, and VS Code. It’s on by default, and it’s a major upgrade: same models, more tasks solved, new ways to work.
Drag files from Solution Explorer or Windows File Explorer into Chat to attach them to a prompt instead of opening them in the editor. This also addresses a request for drag-and-drop file references [https://developercommunity.visualstudio.com/t/Drag-and-Drop-to-add-file-reference-in-G/10932863]. You can use the Test agent to generate tests when Copilot and its testing capability are enabled.
Your browser does not support video playback.
Choose Interactive for request-and-response work or Autopilot to let the agent continue until it considers the task complete. Set Manual or Allow all tool permissions independently. With Autopilot and Manual together, tools not configured for automatic approval are rejected instead of waiting for a prompt. Selecting Allow all shows a warning. Visual Studio saves these modes with each session, and Configure Defaults opens the related Chat settings. These controls address a request to retain MCP and mode settings [https://developercommunity.visualstudio.com/t/Copliot-chat-wont-save-MCP-and-mode-set/11150201].
The new engine also brings ways of working with Copilot that the previous experience didn’t offer.
Steer it mid-task. You no longer need to wait for Copilot to finish before redirecting it. Type a new instruction and press Enter, and Copilot applies it while it works. Until then, your message shows as Pending, and you can select the X to withdraw it.
See what Copilot actually did. Each step shows its results, not just the attempt. Expand any step to view the output, open it in the editor, or copy the exact command Copilot ran.
Review Pull Requests Faster with Change Groups
Large pull requests can mix features, tests, refactoring, and supporting changes across many files. Change Groups uses GitHub Copilot to organize related changes into focused review units, so you can understand the structure before opening every file.
Each group includes tags, a concise summary, and Review focus guidance. You can reorder groups, track progress across groups and files, move between comments, and review related files together instead of piecing them together from a flat list.
Your browser does not support video playback.
CSS Editing Improvements
Color swatches now appear beside CSS, SCSS, and LESS color values, making it easier to preview stylesheet colors in the editor [https://developercommunity.visualstudio.com/content/idea/490436/color-previewsadornments-in-css-less-scss-and-sass.html]. Swatches can resolve CSS custom properties, nested var() references and fallbacks, and resolvable SCSS and LESS variables. Select a swatch to see named-color suggestions or open the picker for hex and functional colors.
Updated schema data adds IntelliSense for modern CSS areas including anchor positioning, animations, fonts, masking, scroll animations, view transitions, and more. Media-query completion suggests feature names and values suited to each feature.
Your browser does not support video playback.
From our entire team, thank you for choosing Visual Studio! For the latest updates, resources, and news, check out the Visual Studio Hub [https://aka.ms/vshub] and stay in touch.
Happy coding!
The Visual Studio team
The post Visual Studio November Update – Faster Workflows, Better Reviews [https://devblogs.microsoft.com/visualstudio/visual-studio-november-update-faster-workflows-better-reviews/] appeared first on Visual Studio Blog [https://devblogs.microsoft.com/visualstudio].
