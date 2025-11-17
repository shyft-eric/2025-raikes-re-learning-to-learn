---
prompt: |
  We are creating a simple nextjs web application using nextjs and tailwindcss to give a presentation to University students on using AI the modern-era of software-development. We are going to be giving a slide-style presentation from this web-app, so we will want to have some sort of markdown renderer for building 10-12 slides covering the initial content and then we are going to do some live demonstration on using AI to assist with learning while gaining experience as a developer. I would like you to create an artifact in @.claude/prompts every time I ask you to do something, with a frontmatter that includes the prompt I gave you, a timestamp (fetch from running date on the command-line) and a summary of the work you did in order to show the full story of how we build out the application.
timestamp: 2025-11-17T19:28:08+00:00
---

# Project Initialization

## Summary of Work

This artifact documents the initialization of the "Re-Learning to Learn: Programming in the Age of AI" presentation project.

### What Was Created

1. **CLAUDE.md** - Comprehensive guidance file for Claude Code containing:
   - Project overview and presentation structure
   - Tech stack documentation (Next.js + Tailwind CSS + Markdown renderer)
   - Development workflow commands (install, dev, build, lint)
   - Architecture overview for the slide system
   - Requirements for prompt artifacts tracking
   - Key presentation concepts and learning patterns to support
   - Live demo requirements and project goals

2. **.claude/prompts/** - Directory structure for storing development artifacts that track the evolution of the application

3. **This artifact (001-initialization.md)** - The first prompt artifact documenting the initialization phase

### Project Context

The presentation is a 50-minute talk structured in 6 parts, targeting university students to teach them how to use AI as a learning tool rather than just a code generator. The web application serves as both the presentation medium and a demonstration of AI-assisted development.

### Next Steps

The project foundation is now set up. Future work will include:
- Initializing the Next.js project with TypeScript
- Installing and configuring Tailwind CSS
- Implementing the markdown-based slide system
- Creating the initial 10-12 slides covering the presentation content
- Building interactive demo components for the live demonstration portions
- Adding navigation and presentation controls

Each subsequent development task will generate its own artifact in this directory, creating a complete narrative of the AI-assisted development process.
