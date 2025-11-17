# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js web application for delivering a slide-style presentation titled **"Re-Learning to Learn: Programming in the Age of AI"**. The presentation targets university students and explores how to use AI tools effectively as learning aids while building fundamental programming skills.

### Presentation Structure (50 minutes)

1. **Part 1** – Framing the New Learning Landscape (5–7 min)
2. **Part 2** – Understanding the Tools (8–10 min)
3. **Part 3** – Applied Learning Patterns (10–12 min)
4. **Part 4** – Live Demo Segment (15–18 min)
   - Pre-staged demo with markdown guide and code scaffolds
   - Live AI agent prompting to generate incomplete React components
   - Optional debugging demonstration
5. **Part 5** – Reflection & Best Practices (5–7 min)
6. **Part 6** – Open Q&A + Spontaneous Demos (5–8 min)

## Tech Stack

- **Next.js** - React framework for the web application
- **Tailwind CSS** - Styling framework
- **Markdown Renderer** - For building 10-12 presentation slides

## Development Workflow

### Initial Setup
```bash
npm install
```

### Running the Development Server
```bash
npm run dev
```
The application will be available at `http://localhost:3000`

### Building for Production
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

## Architecture

### Slide System
The presentation uses a markdown-based slide system where each slide is authored in markdown format and rendered through the web interface. Slides should support:
- Code syntax highlighting for demonstrations
- Interactive code examples (for live demos)
- Navigation between slides

### Prompt Artifacts - MANDATORY REQUIREMENT

**CRITICAL: Every agent must create a prompt artifact for EVERY user request that involves code changes, analysis, or planning.**

#### When to Create Artifacts
Create an artifact in `.claude/prompts/` for:
- ✅ Any code changes (new files, edits, refactoring)
- ✅ Bug fixes and debugging sessions
- ✅ Planning documents and technical analysis
- ✅ Feature implementations
- ✅ Architecture decisions
- ✅ Documentation updates

Do NOT skip this step - it is not optional.

#### Artifact Format
File: `.claude/prompts/YYYY-MM-DD-HHmm-brief-description.md`

Required frontmatter structure:
```markdown
---
timestamp: [ISO 8601 timestamp from `date -Iseconds`]
agent: [your agent type/name]
prompt: |
  [The EXACT user request/prompt]
---

# [Brief Title]

## Summary
[Concise summary of work completed]

## Changes Made
[Bulleted list of specific changes]

## Rationale
[Why these changes were made]

## Testing/Verification
[How to verify the changes work]
```

#### Implementation Steps
1. **BEFORE starting work:** Run `date -Iseconds` to get timestamp
2. **DURING work:** Track all changes made
3. **AFTER completing work:** Create the artifact with complete documentation
4. **ALWAYS:** Include this artifact creation in your todo list

#### Example
```bash
# Get timestamp
date -Iseconds
# Output: 2025-11-17T23:39:48+00:00

# Extract HHmm from timestamp (2339 from 23:39:48)
# Create file: .claude/prompts/2025-11-17-2339-hydration-bugfix-plan.md
```

This creates a complete narrative of the application's development process, which aligns with the presentation's theme of transparent AI-assisted development. **This is not optional - it demonstrates the learning process.**

## Key Presentation Concepts to Support

### Learning Patterns (Part 3)
The application should support demonstrating these patterns:
- **Fill-in-the-Blank Scaffolding** - Incomplete code with placeholders
- **Guided Debugging** - Broken code samples for teaching
- **Explain and Iterate** - Code critique and improvement cycles
- **Reverse Engineering** - Working backward from finished output

### Live Demo Requirements (Part 4)
- Pre-generated markdown guides showing AI-created tutorials
- Capability to display incomplete React components
- Visual comparison of "before/after" code snippets
- Support for live coding demonstrations

## Project Goals

1. Create an engaging slide-based presentation interface
2. Support both static content and live demonstrations
3. Demonstrate AI-assisted learning through the app's own development
4. Provide interactive examples of AI as a teaching tool
5. Enable spontaneous demo generation based on audience requests
