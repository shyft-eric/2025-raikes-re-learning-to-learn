/**
 * Sandbox Landing Page
 *
 * Overview of 5 progressive Next.js/React learning examples using TMDB API.
 * Each example demonstrates specific concepts with intentional gaps for learning.
 */

import Link from 'next/link';

interface ExampleCard {
  id: number;
  title: string;
  description: string;
  learningObjectives: string[];
  route: string;
}

const EXAMPLES: ExampleCard[] = [
  {
    id: 1,
    title: 'Example 1: API Search',
    description:
      'Learn basic TMDB API integration with async/await patterns and TypeScript typing.',
    learningObjectives: [
      'Async/await API calls',
      'TypeScript response typing',
      'Server-side API proxying',
      'Basic error handling',
    ],
    route: '/sandbox/example-1',
  },
  {
    id: 2,
    title: 'Example 2: Movie Cards',
    description:
      'Build reusable React components with props, using hardcoded movie data for reliability.',
    learningObjectives: [
      'Component props & interfaces',
      'Responsive grid layouts',
      'Next.js Image optimization',
      'Component reusability',
    ],
    route: '/sandbox/example-2',
  },
  {
    id: 3,
    title: 'Example 3: Figma to Code',
    description:
      'Translate design specifications into production-ready code with Tailwind CSS.',
    learningObjectives: [
      'Design-to-code workflow',
      'Tailwind utility classes',
      'Visual hierarchy & spacing',
      'Hover states & transitions',
    ],
    route: '/sandbox/example-3',
  },
  {
    id: 4,
    title: 'Example 4: State Management',
    description:
      'Manage complex application state with filtering, sorting, and performance optimization.',
    learningObjectives: [
      'Complex state patterns',
      'useMemo optimization',
      'Controlled form inputs',
      'Array filtering & sorting',
    ],
    route: '/sandbox/example-4',
  },
  {
    id: 5,
    title: 'Example 5: Error Handling',
    description:
      'Implement production-ready error boundaries, loading states, and graceful degradation.',
    learningObjectives: [
      'React error boundaries',
      'Loading UI patterns',
      'Retry logic',
      'Accessibility considerations',
    ],
    route: '/sandbox/example-5',
  },
];

export default function SandboxPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            TMDB Sandbox
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Learn Next.js and React through 5 progressive examples. Each example
            includes working code with intentional learning gaps for you to complete.
          </p>
          <div className="mt-6 text-slate-400">
            <p className="text-sm">
              Powered by The Movie Database (TMDB) API
            </p>
          </div>
        </div>

        {/* Example Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EXAMPLES.map((example) => (
            <Link
              key={example.id}
              href={example.route}
              className="group block"
            >
              <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6 h-full transition-all hover:bg-slate-800/70 hover:border-slate-600 hover:shadow-xl hover:shadow-blue-500/10">
                {/* Example Number Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-blue-400 font-mono text-sm">
                    Example {example.id}
                  </span>
                  <svg
                    className="w-5 h-5 text-slate-500 group-hover:text-blue-400 transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>

                {/* Title */}
                <h2 className="text-2xl font-semibold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {example.title.replace(`Example ${example.id}: `, '')}
                </h2>

                {/* Description */}
                <p className="text-slate-300 mb-4 text-sm">
                  {example.description}
                </p>

                {/* Learning Objectives */}
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                    You'll Learn:
                  </p>
                  <ul className="space-y-1">
                    {example.learningObjectives.map((objective, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-slate-400 flex items-start"
                      >
                        <span className="text-blue-500 mr-2">•</span>
                        {objective}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Footer Info */}
        <div className="mt-12 text-center text-slate-400 text-sm">
          <p>
            Each example builds on previous concepts. Start with Example 1 if
            you're new to Next.js.
          </p>
          <p className="mt-2">
            Look for <code className="text-blue-400 bg-slate-800 px-2 py-1 rounded">TODO</code> comments
            in the code for learning opportunities.
          </p>
        </div>
      </div>
    </div>
  );
}
