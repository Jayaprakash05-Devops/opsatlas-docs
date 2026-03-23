# User Flows

This page describes common end-to-end user journeys in OpsAtlas so users can understand how to move through the product for real tasks, not just what each feature does in isolation.

## Create a Learning Path Manually

Use this when you already know the structure of the topic you want to learn.

1. Sign in with an Enterprise or Admin account.
2. Open the Learning Paths page.
3. Fill in the title, category, description, difficulty, status, and target date.
4. Set the starting progress percentage if you already began the topic outside the app.
5. Save the learning path.
6. Use the Roadmap page to add scheduled milestones linked to that path.

Expected result:
- The learning path becomes part of your planner data.
- It appears in workspace search and on the dashboard when relevant.

## Generate a Learning Path With AI

Use this when you know the goal but want help structuring the work.

1. Sign in with an Enterprise or Admin account.
2. Open the Learning Paths page.
3. In the assistant generation section, describe your goal.
4. Add optional context such as category hint, experience level, timeline, and focus areas.
5. Submit the generation request.
6. Review the created learning path and starter roadmap milestones.
7. Edit the generated records if you want to refine titles, sequencing, or dates.

Expected result:
- A real learning path is created in planner-service.
- Starter roadmap milestones are also created so the plan is immediately actionable.

## Build a Scheduled Roadmap

Use this when you want to translate a learning goal into actual calendar work.

1. Open the Roadmap page.
2. Optionally select an existing learning path.
3. Add a milestone title, description, start time, end time, priority, and status.
4. Save the roadmap item.
5. Review it in the calendar and milestone list.

Expected result:
- The roadmap item appears in both the list and calendar views.
- It is surfaced on the dashboard if it is upcoming.

## Capture Operational Notes

Use this when you want to store short-form knowledge such as commands, setup reminders, or incident learnings.

1. Open the Notes page.
2. Add a title, optional tags, and note content.
3. Save the note.
4. Reopen it from the saved notes list when you need the full content.

Expected result:
- The note becomes searchable and reusable across the workspace.

Why this helps:
- Small but important knowledge stays in the product instead of getting lost in temporary chats or scratch files.
- Users can quickly return to useful commands, reminders, and lessons learned.

## Save a Resource

Use this when you want to preserve external documentation or internal uploaded assets.

### External link flow

1. Open the Resources page.
2. Enter the title, type, URL, and optional description.
3. Save the resource.

### Hosted file or video flow

1. Open the Resources page.
2. Use the upload form to choose a file or video.
3. Add an optional title and description.
4. Upload the file.

Expected result:
- The resource appears in the resource library.
- Hosted videos can be played in-app.
- Hosted files can be downloaded through authenticated endpoints.

Why this helps:
- Important links and uploaded assets stay in one managed place.
- Users can build a reusable library instead of repeatedly searching for the same material.

## Collaborate on a Resource

Use this when a resource needs team context, usage notes, or review feedback.

1. Open the Resources page.
2. Find the saved resource.
3. Scroll to the discussion area on that resource card.
4. Add a comment describing context, review notes, or follow-up decisions.

Expected result:
- The comment is stored directly with the resource.
- Future users can see the discussion without leaving the workspace.

Why this helps:
- The resource stays useful because the team context is preserved beside it.
- Users do not need a separate note or chat thread to explain how the resource should be used.

## Create a Saved Collection

Use this when you want to group related learning assets into a reusable bundle.

1. Open the Collections page.
2. Create a new collection with a name and optional description.
3. Choose the item type you want to add: learning path, resource, or publication.
4. Select the target item.
5. Add it to the collection.
6. Repeat until the bundle reflects the topic or use case you want.

Examples:
- onboarding collection
- certification-prep collection
- Kubernetes deep-dive collection

Expected result:
- The collection can be reopened later as a curated set.
- Each saved item still links back to its original source page.

Why this helps:
- Users can package related material for a clear purpose such as onboarding, certification prep, or a project topic.
- The workspace becomes easier to reuse because related items stay grouped together.

## Search the Workspace

Use this when you know the term, topic, or item name but not where it lives.

1. Start from the dashboard search bar or open the Search page directly.
2. Enter a keyword, topic, title fragment, tool name, or category term.
3. Review results gathered from learning paths, roadmap items, notes, resources, publications, and whiteboards.
4. Use the highlighted text snippets to confirm why each result matched your search.
5. Filter by category if you want to narrow the list to one type of content.
6. Open the matching result and jump directly into the relevant item.

Expected result:
- Search helps you find the right item even if you do not remember which page owns it.
- Search takes you directly to the exact item context when possible.
- Recent queries remain available for reuse.

## Publish a Story or Document

Use this when you want to turn notes and diagrams into a readable output.

1. Open the Publications page.
2. Choose whether you are creating a blog or document.
3. Write in Markdown.
4. Add summary and tags.
5. Insert diagrams or image assets if needed.
6. Save as a draft or publish publicly.

Expected result:
- Drafts stay private in your workspace.
- Published content becomes readable through the public reader routes.

Why this helps:
- Knowledge can move from private notes into a clean, shareable format.
- Users can create durable content instead of leaving ideas scattered across personal drafts.

## Engage With Published Content

Use this when reading public content from the publication feed.

1. Open a published story or document.
2. Read the content in the public reader.
3. Like the publication if it is useful.
4. Add a comment if you want to respond or ask a follow-up question.

Expected result:
- Engagement counts update for the author.
- The publication becomes part of the social knowledge loop, not just a static page.

## Sketch and Save a Whiteboard

Use this when a text note is not enough and the idea needs a diagram.

1. Open the Whiteboard page.
2. Create the diagram using Excalidraw tools.
3. Save the board with a clear name.
4. Optionally export it as PNG.
5. Reuse the saved diagram inside publications or search for it later.

Expected result:
- The diagram is persisted in the backend.
- It becomes available for later editing, export, and reuse.

Why this helps:
- Complex ideas become easier to explain when users can draw them instead of describing everything in text.
- Visual work stays connected to the rest of the workspace through reuse and search.

## Create a Carbon Code Snapshot

Use this when a code block, shell command, or config example needs to be shared as a polished image.

1. Open the Carbon page.
2. Paste the code, command, or configuration snippet.
3. Choose the language, theme, background, font, and display settings.
4. Review the in-app preview.
5. Open the prepared link in Carbon.
6. Export the final image from Carbon for use in a publication, note, or external share.

Expected result:
- Carbon opens with your snippet and styling preferences already filled in.
- Recent Carbon launches remain available in OpsAtlas for quick reuse.

Why this helps:
- Users can move from raw code to a polished visual faster.
- Repeated code-sharing workflows become more consistent across the workspace.

## Practice In The Learning Terminal

Use this when you want to run Linux or DevOps commands as part of learning.

1. Open the Terminal page.
2. Choose a lesson workspace if you want a focused starter scenario.
3. Start with a quick practice command or type your own command.
4. Save useful commands as snippets if you want to reuse them later.
5. Review the output and the current working directory.
6. Reset the sandbox when you want to start again from a clean workspace.

Expected result:
- Commands run inside an isolated Linux-based learning environment.
- The working directory persists across commands until the sandbox is reset.
- Lesson workspaces give the user ready-made files for shell practice, config inspection, incident review, or K8sQuest-style manifest debugging around Services, readiness probes, and RBAC.

Why this helps:
- Learning becomes hands-on instead of only theoretical.
- Users can practice command-line workflows without affecting the main application repository.

## Use the Workspace Assistant

Use this when you want help grounded in your own workspace content.

1. Open the assistant drawer.
2. Start a new conversation or continue an existing one.
3. Ask a question about resources, publications, or next steps.
4. Review the grounded answer and source references.

Expected result:
- The response uses your stored workspace content when available.
- The conversation stays saved so you can return to it later.

Why this helps:
- Users can ask for direction without leaving the workspace or opening many different pages.
- The assistant becomes more useful because it can respond with product context instead of only generic answers.

## Manage Users as an Admin

Use this when you need to govern access or maintain shared content.

1. Sign in as an Admin.
2. Open the Admin page.
3. Review user accounts.
4. Change roles or subscription tiers as needed.
5. Manage shared spotlight content for the dashboard.

Expected result:
- User access changes are applied through the system rather than manual database edits.
- Shared admin-managed content stays current for the rest of the workspace.

Why this helps:
- Administrators can manage access and shared content in a controlled way.
- Governance tasks become part of the product workflow instead of an external operational task.