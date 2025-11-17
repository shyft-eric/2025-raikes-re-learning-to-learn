---
prompt: |
  Great, the one thing I forgot to mention in our agent plan is outlining our folder structure, let's have our research agent start a @.claude/feature/{feature_name} folder for each new thing we add to our app, or the user may start the folder and add a "feature-request.md" file to kick it off if it's too long for a prompt. From there, the agents should each output and read from their respective files, "research.md" > "plan.md" > "task-list.md". Please update the agent files to follow this paradigm.
timestamp: 2025-11-17T21:45:26+00:00
---

# Feature Folder Structure Update

## Summary of Work

Updated all four agent definitions to follow a feature-based folder structure workflow at `.claude/features/{feature_name}/`. This creates a clear, organized development process where each feature has its own dedicated folder containing all research, planning, implementation notes, and optional learning materials.

## Feature Folder Workflow

### File Flow
```
User/Research → research.md → Planning → plan.md + task-list.md → Builder → implementation-notes.md
                                                                     ↓
                                                          Coloring Book (optional)
                                                          → coloring-book/guide.md
                                                          → coloring-book/scaffold/
```

### Complete Feature Folder Structure
```
.claude/features/{feature_name}/
├── feature-request.md          # Optional: User-created detailed request
├── research.md                 # Research agent output
├── plan.md                     # Planning agent output (strategy)
├── task-list.md               # Planning agent output (actionable tasks)
├── implementation-notes.md     # Builder agent output (decisions, challenges)
└── coloring-book/             # Optional: Coloring book agent output
    ├── guide.md               # Learning guide
    ├── scaffold/              # Incomplete code for learning
    │   └── Component.tsx
    └── solution/              # Optional: Completed reference code
        └── Component.tsx
```

## Updated Agent Workflows

### 1. Research Agent (`.claude/agents/research.md`)

**Input**:
- `.claude/features/{feature_name}/feature-request.md` (if user created it)
- User's prompt describing the feature
- Existing codebase context

**Output**:
- `.claude/features/{feature_name}/research.md`

**Process**:
1. Creates feature folder if it doesn't exist
2. Checks for existing `feature-request.md`
3. Conducts research on best practices, technologies, and approaches
4. Writes comprehensive `research.md` with:
   - Feature understanding
   - Recommendations (libraries, approaches)
   - Best practices
   - Technical requirements
   - Implementation considerations
   - Handoff notes for planning agent

### 2. Planning Agent (`.claude/agents/planning.md`)

**Input**:
- `.claude/features/{feature_name}/research.md` (from research agent)
- `.claude/features/{feature_name}/feature-request.md` (if exists)

**Output**:
- `.claude/features/{feature_name}/plan.md` (high-level strategy)
- `.claude/features/{feature_name}/task-list.md` (detailed tasks with checkboxes)

**Process**:
1. Reads research findings
2. Creates implementation strategy
3. Writes `plan.md` with:
   - Research summary
   - Implementation strategy
   - Phase overview
   - Technical approach
   - Risk mitigation
   - Success criteria
4. Writes `task-list.md` with:
   - Phased tasks with checkboxes (`- [ ]`)
   - Complexity ratings (simple/moderate/complex)
   - Acceptance criteria
   - Dependencies
   - Testing checklist

### 3. Builder Agent (`.claude/agents/builder.md`)

**Input**:
- `.claude/features/{feature_name}/task-list.md` (from planning agent)
- `.claude/features/{feature_name}/plan.md` (for context)
- `.claude/features/{feature_name}/research.md` (for technical details)

**Output**:
- Actual application code (in appropriate `src/` directories)
- `.claude/features/{feature_name}/implementation-notes.md`
- Updates to `task-list.md` (checks off completed tasks: `- [x]`)

**Process**:
1. Reads all three input files
2. Uses TodoWrite to track progress
3. Implements tasks one at a time
4. Updates `task-list.md` checkboxes as tasks complete
5. Documents important decisions in `implementation-notes.md`:
   - Technical decisions and rationale
   - Challenges encountered and solutions
   - Deviations from plan (with justification)
   - Code patterns established
   - Future improvements needed
   - Files modified/created

### 4. Coloring Book Agent (`.claude/agents/coloring-book.md`)

**Two Operating Modes**:

#### Mode 1: Feature-Based
For creating learning versions of planned features.

**Input**:
- `.claude/features/{feature_name}/research.md`, `plan.md`, or `task-list.md`

**Output**:
- `.claude/features/{feature_name}/coloring-book/guide.md`
- `.claude/features/{feature_name}/coloring-book/scaffold/[components].tsx`
- `.claude/features/{feature_name}/coloring-book/solution/[components].tsx` (optional)

#### Mode 2: Standalone
For ad-hoc learning exercises (e.g., spontaneous presentation demos).

**Input**:
- User request for a specific learning exercise

**Output**:
- `.claude/learning-guides/{topic_name}/guide.md`
- `.claude/learning-guides/{topic_name}/scaffold/[components].tsx`
- `.claude/learning-guides/{topic_name}/solution/[components].tsx` (optional)

**Process** (both modes):
1. Determines if feature-based or standalone
2. Creates appropriate directory structure
3. Writes scaffold code that compiles but has strategic learning gaps
4. Writes comprehensive learning guide with:
   - What's being built
   - What's already done
   - Learning tasks (sequenced by difficulty)
   - Hints (not solutions)
   - Exploration challenges
   - Reflection questions

## Benefits of This Structure

1. **Organization**: Each feature has all related documentation in one place
2. **Traceability**: Clear path from research → planning → implementation
3. **Collaboration**: Agents hand off work through well-defined files
4. **Progress Tracking**: Task-list.md provides visual progress with checkboxes
5. **Learning Support**: Optional coloring-book materials for education
6. **Documentation**: Implementation notes capture decisions and learnings
7. **Scalability**: Easy to add new features without cluttering the repository

## Example Feature Development Flow

```bash
# User or Research agent creates feature folder
mkdir -p .claude/features/slide-navigation

# Research agent investigates
# → Creates: .claude/features/slide-navigation/research.md

# Planning agent designs approach
# → Creates: .claude/features/slide-navigation/plan.md
#            .claude/features/slide-navigation/task-list.md

# Builder agent implements
# → Updates: .claude/features/slide-navigation/task-list.md (checks boxes)
# → Creates: .claude/features/slide-navigation/implementation-notes.md
# → Creates: src/components/SlideNavigation.tsx (actual code)

# Optionally, Coloring book agent creates learning materials
# → Creates: .claude/features/slide-navigation/coloring-book/guide.md
#            .claude/features/slide-navigation/coloring-book/scaffold/SlideNav.tsx
```

## Directory Overview

```
.claude/
├── agents/                    # Agent definitions
│   ├── research.md
│   ├── planning.md
│   ├── builder.md
│   └── coloring-book.md
├── features/                  # Feature-specific work
│   └── {feature_name}/
│       ├── feature-request.md       (optional)
│       ├── research.md              (research agent)
│       ├── plan.md                  (planning agent)
│       ├── task-list.md            (planning agent, updated by builder)
│       ├── implementation-notes.md  (builder agent)
│       └── coloring-book/          (optional, coloring-book agent)
│           ├── guide.md
│           ├── scaffold/
│           └── solution/
├── learning-guides/           # Standalone learning materials
│   └── {topic_name}/
│       ├── guide.md
│       ├── scaffold/
│       └── solution/
└── prompts/                   # Development artifacts
    ├── 001-initialization.md
    ├── 002-agent-definitions.md
    └── 003-feature-folder-structure.md
```

## Changes Made to Agent Files

### Research Agent
- Added "Feature Folder Workflow" section
- Specified input: `feature-request.md` (optional) + user prompt
- Specified output: `research.md` with structured template
- Added file management instructions
- Updated handoff section to reference file-based workflow

### Planning Agent
- Added "Feature Folder Workflow" section
- Specified inputs: `research.md` and `feature-request.md`
- Specified two outputs: `plan.md` and `task-list.md`
- Provided detailed templates for both files
- Added checkbox format for task tracking
- Updated handoff to reference `task-list.md`

### Builder Agent
- Added "Feature Folder Workflow" section at the beginning
- Specified three inputs: `task-list.md`, `plan.md`, `research.md`
- Added `implementation-notes.md` as output
- Updated working process to include updating checkboxes in task-list.md
- Added extensive "File Management" section with:
  - Feature folder structure diagram
  - Instructions to update task-list.md checkboxes
  - Detailed `implementation-notes.md` template
  - Examples of what to document

### Coloring Book Agent
- Added "Workflow" section distinguishing two modes
- Specified different folder structures for feature-based vs standalone
- Updated "Output Format" to show different locations for each mode
- Added "File Management Examples" section with complete folder structures
- Updated success criteria to include proper folder organization
- Added checklist to determine mode and create appropriate structure

## Next Steps

The agent system is now fully configured with a clear, organized workflow. Ready to:
1. Kick off the first feature (e.g., Next.js project initialization)
2. Have research agent create `.claude/features/nextjs-foundation/research.md`
3. Flow through planning and building
4. Demonstrate the coloring-book agent during presentation development
