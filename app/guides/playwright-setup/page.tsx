'use client'

import Link from 'next/link'
import Navigation from '../../components/Navigation'
import Footer from '../../components/Footer'
import { ArrowLeft } from 'lucide-react'

export default function PlaywrightSetupGuide() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-grow pt-32">
        {/* Header */}
        <section className="px-4 sm:px-6 py-8 border-b border-gray-200 dark:border-gray-800">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/guides"
              className="inline-flex items-center gap-2 text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 mb-6 transition"
            >
              <ArrowLeft size={18} />
              Back to Guides
            </Link>
            <h1 className="text-4xl font-bold mb-3">Playwright Setup & Best Practices</h1>
            <div className="flex gap-4 text-sm text-gray-600 dark:text-gray-400">
              <span>📅 Published Jan 2024</span>
              <span>⏱️ 10 min read</span>
              <span className="px-3 py-1 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 rounded-full">
                Framework
              </span>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="px-4 sm:px-6 py-12">
          <div className="max-w-3xl mx-auto prose dark:prose-invert prose-sm sm:prose-base">
            <div className="space-y-8 text-gray-700 dark:text-gray-300">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Introduction
                </h2>
                <p>
                  Playwright is a modern test automation framework that allows you to write tests for web applications
                  across different browsers. This guide covers setup, project structure, and best practices for building
                  scalable automation frameworks.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Prerequisites
                </h2>
                <ul className="space-y-2 ml-4">
                  <li>• Node.js 14+ installed</li>
                  <li>• Basic JavaScript/TypeScript knowledge</li>
                  <li>• npm or yarn package manager</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Installation
                </h2>
                <p className="mb-3">Create a new project and install Playwright:</p>
                <div className="bg-gray-900 dark:bg-gray-950 text-gray-100 p-4 rounded-lg overflow-x-auto mb-4">
                  <code className="text-sm">{`npm init -y
npm install -D @playwright/test`}</code>
                </div>
                <p>
                  Install the browsers that Playwright will use to run tests:
                </p>
                <div className="bg-gray-900 dark:bg-gray-950 text-gray-100 p-4 rounded-lg overflow-x-auto">
                  <code className="text-sm">{`npx playwright install`}</code>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Project Structure
                </h2>
                <p className="mb-3">Recommended folder structure for scalable automation:</p>
                <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg text-sm font-mono">
                  <pre>{`project-root/
├── tests/
│   ├── unit/
│   ├── e2e/
│   └── api/
├── pages/
│   └── basePage.ts
├── utils/
│   ├── helpers.ts
│   └── config.ts
├── data/
│   └── testData.json
├── playwright.config.ts
└── package.json`}</pre>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Writing Your First Test
                </h2>
                <p className="mb-3">Create a simple test file:</p>
                <div className="bg-gray-900 dark:bg-gray-950 text-gray-100 p-4 rounded-lg overflow-x-auto">
                  <code className="text-sm">{`import { test, expect } from '@playwright/test';

test('should navigate to home page', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
});`}</code>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Running Tests
                </h2>
                <div className="bg-gray-900 dark:bg-gray-950 text-gray-100 p-4 rounded-lg overflow-x-auto mb-3">
                  <code className="text-sm">{`# Run all tests
npx playwright test

# Run tests in specific file
npx playwright test tests/example.spec.ts

# Run tests in headed mode (see browser)
npx playwright test --headed

# Run tests in debug mode
npx playwright test --debug`}</code>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Best Practices
                </h2>
                <ul className="space-y-2 ml-4">
                  <li>✓ Use Page Object Model pattern for maintainability</li>
                  <li>✓ Keep selectors in separate constants or data files</li>
                  <li>✓ Use explicit waits instead of hardcoded delays</li>
                  <li>✓ Implement proper error handling and logging</li>
                  <li>✓ Use fixtures for setup and teardown</li>
                  <li>✓ Configure parallel execution for faster test runs</li>
                </ul>
              </div>

              <div className="bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-800 p-6 rounded-lg">
                <h3 className="font-semibold text-teal-900 dark:text-teal-100 mb-2">
                  💡 Pro Tip
                </h3>
                <p className="text-teal-800 dark:text-teal-300">
                  Use Playwright Inspector to generate selectors and debug tests interactively:
                  <code className="bg-teal-100 dark:bg-teal-800 px-2 py-1 rounded ml-2 text-sm">
                    npx playwright codegen https://example.com
                  </code>
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Next Steps
                </h2>
                <ul className="space-y-2 ml-4">
                  <li>• Learn the Page Object Model pattern</li>
                  <li>• Configure CI/CD integration with GitHub Actions</li>
                  <li>• Implement accessibility testing with Playwright</li>
                  <li>• Set up API testing with Playwright APIRequestContext</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <section className="py-12 px-4 sm:px-6 border-t border-gray-200 dark:border-gray-800">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/guides"
              className="inline-flex items-center gap-2 text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 transition font-medium"
            >
              <ArrowLeft size={18} />
              Back to all guides
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
