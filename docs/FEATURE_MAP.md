# Feature Map

This page shows how the main OpsAtlas features connect as a workspace rather than as isolated modules.

## Product Relationship Map

```mermaid
flowchart TD
    A[Dashboard] --> B[Workspace Search]
    A --> C[Learning Paths]
    A --> D[Roadmap]
    A --> E[Notes]
    A --> F[Resources]
    A --> G[Publications]
    A --> H[Whiteboard]
    A --> I[Collections]
    A --> J[Assistant]
    A --> K[Profile]

    J --> C
    J --> D
    J --> F
    J --> G

    C --> D
    C --> I
    D --> B
    E --> B
    F --> B
    F --> I
    F --> J
    G --> B
    G --> I
    G --> J
    H --> B
    H --> G
    I --> B
    K --> L[Public Profile]

    M[Admin] --> N[User Roles and Tiers]
    M --> O[Shared Video Spotlight]
    O --> A
```

## How To Read This Map

- The dashboard is the main workspace entry point.
- Search acts as a cross-cutting discovery layer across content types.
- Learning paths and roadmap are the core planning pair.
- Notes, resources, publications, and whiteboards form the knowledge and output layer.
- Collections organize assets across multiple content types.
- The assistant sits on top of workspace content and can now create planning artifacts.
- Admin features govern access and shared content rather than day-to-day user work.

## Functional Layers

### Planning layer

- Learning paths
- AI-generated learning paths
- Roadmap planner

Purpose:
- Helps users define goals and schedule execution.

### Knowledge layer

- Notes
- Resources
- Resource comments
- Saved collections

Purpose:
- Helps users store, discuss, and organize useful material.

### Output layer

- Publications
- Whiteboards
- Public profiles

Purpose:
- Helps users turn internal progress into visible output and reusable artifacts.

### Discovery and assistance layer

- Workspace search
- Assistant

Purpose:
- Helps users find information quickly and act on it with less friction.

### Governance layer

- User and tier management
- Shared spotlight administration
- Access audit trail

Purpose:
- Helps operators control who can use premium functionality and what shared content is visible.