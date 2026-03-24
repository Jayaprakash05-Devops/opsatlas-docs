# Product Features

This page explains the functional purpose of each major OpsAtlas capability so users can understand what each feature is for, when to use it, and how the parts of the product fit together.

## Product Overview

OpsAtlas is an engineering growth workspace. It combines planning, execution tracking, knowledge capture, publishing, media handling, collaboration, and AI assistance in one application.

The product is designed around a practical engineering workflow:

1. Define what to learn.
2. Schedule the work.
3. Capture notes and useful resources.
4. Discuss and organize important material.
5. Publish what was learned.
6. Reuse that knowledge through search and the assistant.

## Plan Comparison

| Capability | Community | Enterprise | Admin |
| --- | --- | --- | --- |
| Sign in and manage account | Yes | Yes | Yes |
| Plan picker after registration | Yes | Yes | Yes |
| Minimal profile editing | Yes | Yes | Yes |
| Public profile sharing | Limited | Yes | Yes |
| Shared video spotlight | Yes | Yes | Yes |
| Upgrade page and plan comparison | Yes | Yes | Yes |
| Full dashboard | No | Yes | Yes |
| Workspace search | No | Yes | Yes |
| Learning paths | No | Yes | Yes |
| Assistant-generated learning paths | No | Yes | Yes |
| Roadmap planner | No | Yes | Yes |
| Notes | No | Yes | Yes |
| Resources and hosted uploads | No | Yes | Yes |
| Resource comments | No | Yes | Yes |
| Saved collections | No | Yes | Yes |
| Publications and publishing | No | Yes | Yes |
| Whiteboards | No | Yes | Yes |
| Carbon code snapshots | No | Yes | Yes |
| Learning terminal | No | Yes | Yes |
| Certifications workspace | No | Yes | Yes |
| In-app AI assistant | No | Yes | Yes |
| User and tier administration | No | No | Yes |
| Shared spotlight management | No | No | Yes |

## Core User Features

### Registration and Login

Function:
- Lets users create accounts and access the workspace securely.
- Issues JWT-backed sessions through the gateway.
- Applies backend-enforced password rules during registration.
- Presents a centered glass-card sign-in page with tab-based switching between Sign in and Create account.
- Starts new accounts with the Community plan and forwards them to the plan picker immediately after registration.

What the user gets:
- A personal account with consistent access across all protected features.
- Secure sign-in behavior with plan-aware access control.
- A clear starting point that does not require navigating settings to understand plan capabilities.

### Plan Picker After Registration

Function:
- Appears immediately after a new account is created.
- Asks the user to confirm either Community or Enterprise before entering the dashboard.
- Sets the right expectations about which workspace capabilities are available from the first session.

What the user gets:
- An explicit plan confirmation step rather than discovering limits later.
- A clean starting context for first-time workspace use.

### Upgrade Page

Function:
- Available at `/upgrade` from the sidebar "Plans & features" link visible to Community users, and from the dashboard upgrade banner.
- Shows a 16-row side-by-side comparison of Community and Enterprise capabilities.
- Explains the 3-step process for requesting an Enterprise upgrade.

What the user gets:
- A clear picture of everything that becomes available on Enterprise without contacting support.
- A low-friction entry point to starting an upgrade request when the user is ready.

Typical user scenarios:
- A Community user reaches the dashboard and wants to know what the Enterprise plan includes before upgrading.
- A user clicks the amber banner on the Community dashboard to see the full feature list.
- A team member wants to understand the upgrade request process before raising it with their organisation.

### Dashboard

Function:
- Serves as the main starting point after login.
- Brings the user’s important workspace information into one place, such as active work, recent activity, and shared video content.
- Helps users decide what to work on next without opening several separate pages first.

What the user gets:
- A quick snapshot of where their learning and execution stand.
- Fast access to current priorities without navigating through multiple pages.
- A clearer daily starting point when returning to the workspace.

### Dashboard Search Entry

Function:
- Places a search input at the top of the Enterprise dashboard.
- Sends the user directly into full search with the typed query preserved.

What the user gets:
- A faster path into the workspace when they know what they want to find.
- Less dependence on remembering which section owns a specific item.

### Global Workspace Search

Function:
- Gives the user one search box for the main workspace content instead of forcing them to open each module one by one.
- Searches across learning paths, roadmap items, notes, resources, publications, and whiteboards.
- Checks both titles and meaningful content so users can search by topic, keyword, tool name, or part of a title.
- Combines results from multiple services, ranks the best matches first, and shows which module each result belongs to.
- Supports category filters, highlighted matches, recent-search history, and deep links into the exact item.

What the user gets:
- One search experience across the full workspace.
- A faster way to find something when the user remembers the subject but not the page where it was saved.
- A preview of why each result matched, so the user can choose the right item before opening it.
- Exact navigation into the relevant item rather than just landing on the page that contains it.

Typical user scenarios:
- Search for "kubernetes" to find notes, learning paths, and resources related to Kubernetes.
- Search for "incident response" to reopen a roadmap item, note, or publication tied to that topic.
- Search for part of a title, such as "terraform checklist", when the full item name is not remembered.

### Profile Management

Function:
- Lets users maintain professional profile information such as bio, social links, work experience, profile visibility, and uploaded media.
- Keeps personal identity, career context, and visible achievements in one place.

What the user gets:
- A workspace identity that reflects engineering experience and learning progress.
- A profile that can be used privately inside the app or shared publicly when enabled.
- A stronger personal record than a basic account page.

### Public Profiles

Function:
- Publishes a user’s profile through a public route using a slug or UUID-based fallback.
- Makes it possible to share a professional profile outside the signed-in workspace when the user chooses to enable it.

What the user gets:
- A shareable public engineering profile.
- Control over whether the profile is visible outside the authenticated product.
- A simple way to present skills, achievements, and background to other people.

### Certifications

Function:
- Lets users upload certification badges and related metadata.

What the user gets:
- A record of formal achievements that complements learning plans, roadmap work, and publications.

## Planning Features

### Learning Paths

Function:
- Lets users define structured learning tracks with title, description, category, difficulty, status, target date, and progress.

What the user gets:
- A durable plan for what they want to learn.
- A clear place to track progress over time.

### AI-Generated Learning Paths

Function:
- Lets the user explain what they want to learn without having to design the full plan manually.
- Accepts inputs such as goal, experience level, target timeline, and focus areas.
- Uses the assistant to create a structured learning path draft with starter roadmap milestones.
- Saves the generated output as a real plan inside the workspace so the user can edit, track, and continue it later.

What the user gets:
- A faster way to start planning when they know the outcome but not the structure.
- A ready-made first version of the plan instead of a blank page.
- A usable learning path and roadmap that can be refined over time rather than a one-time chat response.

Typical user scenarios:
- "I want to become confident in Kubernetes in 8 weeks."
- "Create a DevOps interview preparation path for a mid-level engineer."
- "Build a cloud security learning plan focused on AWS and incident response."

### Roadmap Planner

Function:
- Lets users create scheduled milestones with start and end times, priority, status, and optional linkage to a learning path.
- Displays roadmap items in a calendar-oriented interface.

What the user gets:
- A way to convert learning goals into actual calendar commitments.
- Better visibility into upcoming work and sequencing.

## Knowledge Features

### Notes

Function:
- Provides a personal note repository for short-form learning and operational knowledge.
- Supports quick viewing in a popup and editing inside the workspace.
- Helps users capture small but useful details without turning them into large documents.

What the user gets:
- A lightweight capture tool for ideas, runbooks, reminders, and reference material.
- A fast place to save practical knowledge while working.

Typical user scenarios:
- Save a command sequence used during troubleshooting.
- Keep a reminder about deployment steps or environment setup.
- Capture lessons learned after an incident or experiment.

### Resources Library

Function:
- Stores external links and uploaded files or videos.
- Supports S3-compatible hosted assets and in-app playback for hosted videos.
- Gives users one place to keep useful references instead of losing them across browser tabs, chats, or local folders.

What the user gets:
- A central library for useful engineering content.
- One place for both bookmarks and internal uploaded assets.
- Easier reuse of documents, recordings, and links across the workspace.

Typical user scenarios:
- Save an external article, vendor doc, or repository link.
- Upload an internal checklist, design file, or recorded walkthrough.
- Keep a training video available inside the app for later review.

### Resource Comments

Function:
- Adds a discussion area directly on each saved resource.
- Lets users store context, review notes, decisions, and follow-up comments beside the resource itself.
- Keeps the conversation attached to the link or file so future users understand why the resource matters.

What the user gets:
- Shared context that stays attached to the resource.
- A clearer record of how a resource should be used, reviewed, or interpreted.
- Better collaboration than a plain bookmark list.

Typical user scenarios:
- Add a note explaining why a document is useful for onboarding.
- Record feedback after reviewing a video, article, or runbook.
- Capture team decisions about whether a resource should be reused later.

### Saved Collections

Function:
- Lets users create named bundles that group learning paths, resources, and publications in one place.
- Helps users organize related items around a theme, purpose, or audience instead of keeping them scattered across modules.
- Supports reusable sets such as onboarding packs, study sets, certification bundles, or topic collections.

What the user gets:
- A way to organize cross-feature content into reusable sets.
- Faster reuse and sharing of curated material inside the workspace.
- A simple way to reopen a full set of related items later without searching for each one again.

Typical user scenarios:
- Build an onboarding collection for new team members.
- Create a certification-prep bundle with learning paths, study resources, and supporting publications.
- Save a topic-based collection such as Kubernetes, observability, or incident response.

## Publishing and Sharing Features

### Publications Workspace

Function:
- Supports Markdown authoring for blogs and documents.
- Lets users keep drafts private or publish content publicly.
- Helps users turn notes, diagrams, and experience into readable content for others.

What the user gets:
- A place to turn learning into written output.
- A reusable publishing workflow for internal or public-facing engineering content.
- A way to document knowledge in a format that can be shared and revisited.

Typical user scenarios:
- Publish a write-up about a project or incident.
- Convert rough notes into a structured document.
- Share a learning summary with diagrams and references.

### Publication Likes and Comments

Function:
- Lets readers engage with published content using likes and comments.

What the user gets:
- Feedback on what published material is valuable.
- A more interactive publishing experience than static documents alone.

## Visual and Media Features

### Whiteboard

Function:
- Embeds Excalidraw for architecture sketches, diagrams, and visual planning.
- Saves diagrams in the backend and supports export.
- Gives users a visual way to explain ideas that are difficult to capture in plain text alone.

What the user gets:
- A visual workspace for system thinking and communication.
- Diagram reuse in publications and discovery through search.
- A better way to document flows, architecture, and planning conversations.

Typical user scenarios:
- Sketch a system architecture before implementation.
- Map an incident flow or troubleshooting process.
- Create a diagram that will later be reused in a publication.

### Carbon Code Snapshots

Function:
- Lets users prepare a code, shell, or configuration snippet inside OpsAtlas and open it directly in carbon.now.sh.
- Preserves presentation settings such as theme, background, font, line numbers, and padding.
- Keeps recent Carbon launches locally so users can reopen or reload previous snippet setups quickly.

What the user gets:
- A faster way to turn useful snippets into polished visuals for sharing.
- Less manual re-entry when moving from workspace content into Carbon.
- A repeatable way to create code snapshots for publications, notes, demos, or social sharing.

Typical user scenarios:
- Turn a shell command sequence into an onboarding image.
- Generate a styled code snapshot for a blog or internal document.
- Reuse a saved Carbon preset for recurring architecture or automation examples.

### Learning Terminal

Function:
- Provides a Linux learning terminal inside OpsAtlas for practicing shell and DevOps commands.
- Runs commands in an isolated sandbox instead of the main application repository environment.
- Keeps the current working directory for the session and includes lesson-specific starter workspaces for learning.
- Supports saved command snippets so users can keep reusable commands close to the terminal.

What the user gets:
- A real command-line space for hands-on learning.
- A safer place to practice shell navigation, inspection, and tooling commands.
- A terminal workflow that fits naturally alongside notes, resources, Carbon snapshots, and publications.

Typical user scenarios:
- Practice `ls`, `pwd`, `cat`, `find`, and shell navigation.
- Switch between shell, config-inspection, incident-drill, and K8sQuest-style debugging lesson workspaces for services, readiness probes, and RBAC fixes.
- Save useful commands as snippets and reload them later without retyping.
- Capture useful terminal output in notes or convert commands into shareable Carbon images.

### Video Spotlight

Function:
- Shows shared dashboard video content configured by admins.
- Highlights useful learning videos in a common place so users can discover content without searching for it first.
- Supports fallback thumbnail derivation for YouTube-style links.

What the user gets:
- A shared discovery surface for engineering learning content.
- A simple way to see recommended videos when entering the workspace.
- A useful limited experience even for Commercial users.

## AI Assistance

### Workspace Assistant

Function:
- Provides an in-app assistant drawer for Enterprise and Admin users.
- Stores sessions and messages so users can return to earlier conversations.
- Answers questions using workspace content such as resources and publications when relevant.
- Uses OpenAI when configured through `APP_CHAT_OPENAI_API_KEY`, otherwise falls back to a mock provider locally.

What the user gets:
- Context-aware help without leaving the product.
- A faster way to get guidance when the user needs direction, ideas, or next steps.
- A foundation for workflow automation, not just chat responses.

Typical user scenarios:
- Ask what to study next after reviewing saved resources.
- Request help summarizing relevant workspace material.
- Use the assistant as a starting point before creating a learning path or publication.

## Admin Features

### User and Tier Management

Function:
- Lets admins manage user roles and subscription tiers.
- Controls who can access premium workspace capabilities and administrative functions.
- Gives administrators a supported product workflow for access changes instead of manual back-end edits.

What the user gets:
- Better governance and easier control of product rollout.
- A clearer and safer way to manage who gets which level of access.

### Shared Spotlight Management

Function:
- Lets admins create, edit, and remove shared dashboard spotlight videos.
- Allows administrators to keep the shared dashboard content relevant to current learning priorities.

What the user gets:
- A centrally managed shared learning surface.
- Better control over what all users see first on the dashboard.

### Access Audit Trail

Function:
- Records key access and tier changes for administrative and billing-driven actions.
- Keeps a trace of important permission changes so administrators can review what happened later.

What the user gets:
- Better operational traceability when workspace permissions change.
- More confidence when handling role changes, upgrades, and access issues.

## Supporting Platform Features

### Hosted File and Video Storage

Function:
- Uses S3-compatible storage for uploaded media and hosted content.

What the user gets:
- More scalable handling of files and video than storing binary content in the database.

### Observability

Function:
- Includes metrics, logs, and tracing for the local and deployment environments.

What the user gets:
- More reliable operations and easier troubleshooting when features grow more complex.

### Messaging and Events

Function:
- Publishes domain events through RabbitMQ-compatible messaging.

What the user gets:
- A platform that is easier to extend with asynchronous workflows and downstream processing.