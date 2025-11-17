---
prompt: |
  Let's start off with a few agents to get the project scaffolded out. For doing the initial work of setting up our nextjs app I'd like to have a three-tiered agent approach--a research agent to focus on best-practices and distilling requirements and features for the application; a planning agent for taking the output of the research and designing bite-sized task lists broken into logical phases for the final agent; the builder agent who keeps track of their progress from the provided task lists and builds the application. Then I would like to add a new agent type that we will demo during the presentation, this agent specializes in designing simple pages to our nextjs app in a "coloring-book" style. They will build out content as requested by the user, but intentionally leave some portions of the code left out. Alongside the code they output, they will produce a "learning-guide" in markdown format that explains what they did, how it works, and provides some open-ended instructions to prompt the user to go in and modify the code to see how things work. It could be adjusting css, it could be creating a type-definition, it could be wiring up a hook. The code they produce should successfully compile and render, but should leave out some components that are useful for training a junior developer. Create these 4 agent definitions in @.claude/agents so we can use them to get the app up and running
timestamp: 2025-11-17T21:32:51+00:00
---

# Custom Agent Definitions

## Summary of Work

Created four specialized agent definitions in `.claude/agents/` to support a three-tiered development workflow plus a unique educational agent for the presentation demos.

## Agents Created

### 1. Research Agent (`.claude/agents/research.md`)

**Purpose**: Focus on best-practices and distilling requirements/features

**Key Capabilities**:
- Investigates Next.js, Tailwind CSS, and markdown rendering best practices
- Analyzes and clarifies project requirements
- Evaluates technology options and provides recommendations
- Synthesizes findings into structured documentation
- Identifies dependencies, constraints, and potential challenges

**Output Format**: Structured research reports with summary, recommendations, best practices, technical requirements, and references

**Handoff**: Provides planning agent with clear feature definitions, recommended technologies, and implementation guidance

### 2. Planning Agent (`.claude/agents/planning.md`)

**Purpose**: Transform research into actionable, bite-sized task lists organized into logical phases

**Key Capabilities**:
- Breaks down complex features into manageable tasks
- Organizes tasks into development phases (Foundation → Core Features → Integration → Polish)
- Manages task dependencies and identifies parallel work opportunities
- Assesses risks and suggests contingency approaches
- Estimates task complexity (simple/moderate/complex)

**Output Format**: Phased task lists with clear acceptance criteria, dependencies, and implementation notes

**Planning Principles**:
- Tasks should take 15-60 minutes typically
- Each task has clear definition of done
- Progressive enhancement approach (MVP first)
- Includes validation/testing checkpoints

**Handoff**: Provides builder agent with ordered, concrete tasks ready for execution

### 3. Builder Agent (`.claude/agents/builder.md`)

**Purpose**: Execute task lists systematically while maintaining quality and tracking progress

**Key Capabilities**:
- Implements planned tasks with high code quality
- **Mandatory progress tracking** using TodoWrite tool
- Follows Next.js/React/TypeScript best practices
- Tests and validates each feature after implementation
- Creates prompt artifacts for significant features
- Reports completion with clear summaries

**Implementation Guidelines**:
- Uses Next.js App Router (not Pages Router)
- Follows TypeScript best practices (proper types, avoid `any`)
- Applies Tailwind CSS with mobile-first responsive design
- Organizes files logically (app/, components/, lib/, types/)

**Quality Checklist**: Code runs without errors, types are correct, no console warnings, responsive design works, acceptance criteria met

**Special Considerations**: Creates artifacts in `.claude/prompts/` for significant features; writes educational, readable code suitable for demonstration

### 4. Coloring Book Agent (`.claude/agents/coloring-book.md`)

**Purpose**: Create educational "coloring book" style code with intentional gaps for junior developers to complete

**Philosophy**: Like a coloring book provides outlines to fill in, this agent provides code scaffolds with strategic learning gaps

**Key Capabilities**:
- Builds Next.js components that **compile and run** even when incomplete
- Strategically leaves educational gaps (types, hooks, styling, logic)
- Creates comprehensive markdown learning guides alongside code
- Designs multiple difficulty levels (⭐ beginner, ⭐⭐ intermediate, ⭐⭐⭐ advanced)

**Learning Gap Types**:
- **TypeScript**: Missing type definitions, incomplete interfaces
- **React Hooks**: Missing useState/useEffect implementation
- **Styling**: Tailwind classes to add, responsive design
- **Logic**: Conditional rendering, array methods, event handlers
- **Integration**: API routes, component composition, props passing

**Dual Output**:
1. **Code files** with clear TODO comments and type hints
2. **Learning guide** in `.claude/learning-guides/` with:
   - Overview of what's being built
   - Explanation of provided scaffold
   - Sequenced learning tasks with difficulty ratings
   - Hints (not solutions)
   - Exploration challenges
   - Reflection questions
   - Extension suggestions

**Example Gap Patterns**:
```typescript
// Beginner: Fill in type definition
type ButtonProps = /* YOUR CODE HERE */ {
  label: string;
  onClick: () => void;
};

// Intermediate: Implement useEffect hook
// TODO: Fetch users when component mounts
/* YOUR CODE HERE */

// Advanced: Create custom hook
function useModal() {
  /* YOUR CODE HERE */
}
```

**Quality Requirements**:
- Code must compile in incomplete state
- Gaps clearly marked with TODO comments
- TypeScript hints guide completion
- Learning guides are friendly and encouraging
- Tasks sequenced easy → hard
- Appropriate for live demos (5-10 min completion)

## Three-Tiered Workflow

The development process flows as:

1. **Research Agent** → Investigates best practices, evaluates technologies, clarifies requirements
2. **Planning Agent** → Transforms research into phased task lists with clear dependencies
3. **Builder Agent** → Executes tasks systematically, tracks progress, delivers working software

## Educational Demo Agent

The **Coloring Book Agent** operates independently to create teaching materials that:
- Demonstrate the "fill-in-the-blank scaffolding" learning pattern from Part 3 of the presentation
- Support live demos in Part 4 showing AI as a tutor that builds exercises
- Enable spontaneous demo generation for Part 6 audience requests
- Teach junior developers through hands-on code completion
- Encourage experimentation and active learning

## Directory Structure

```
.claude/
├── agents/
│   ├── research.md          # Best practices & requirements analysis
│   ├── planning.md          # Task breakdown & phase organization
│   ├── builder.md           # Systematic implementation
│   └── coloring-book.md     # Educational scaffolds
├── prompts/                 # Development artifacts
└── learning-guides/         # Educational guides from coloring-book agent
```

## Integration with Presentation

These agents directly support the presentation's theme of "Re-Learning to Learn with AI":

- The **three-tiered workflow** demonstrates professional AI-assisted development
- The **coloring-book agent** embodies the teaching philosophy of AI as a learning guide
- The **prompt artifacts** create a transparent development narrative
- The **learning guides** model how AI can create educational experiences

## Next Steps

With these agents defined, we can now:
1. Invoke the **research agent** to gather Next.js/Tailwind/markdown rendering best practices
2. Use the **planning agent** to create a phased implementation roadmap
3. Execute with the **builder agent** to scaffold out the application
4. Demonstrate the **coloring-book agent** during the presentation to generate live learning exercises

The agents are ready to coordinate and build the presentation application.
