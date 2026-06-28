'use client'

import Link from 'next/link'
import Navigation from '../../components/Navigation'
import Footer from '../../components/Footer'
import { ArrowLeft } from 'lucide-react'

export default function PlaywrightInterviewGuide() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-grow pt-32">
        {/* Header */}
        <section className="px-4 sm:px-6 py-8 border-b border-gray-200 dark:border-gray-800">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/guides"
              className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 mb-6 transition"
            >
              <ArrowLeft size={18} />
              Back to Guides
            </Link>
            <h1 className="text-4xl sm:text-5xl font-bold mb-3">💼 Playwright Interview Prep - Complete Guide</h1>
            <div className="flex gap-4 text-sm text-gray-600 dark:text-gray-400 flex-wrap">
              <span>📅 Updated Jan 2025</span>
              <span>⏱️ 80+ Q&A</span>
              <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full">
                Interview Ready
              </span>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="px-4 sm:px-6 py-12">
          <div className="max-w-4xl mx-auto space-y-8">
            
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Beginner Level Questions</h2>
              
              <div className="space-y-4">
                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Q: What is Playwright?</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Playwright is an open-source, end-to-end test automation framework by Microsoft for Chromium, Firefox, and WebKit. Built for speed and reliability with auto-waiting, tracing, and video recording built-in.
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Q: What languages does Playwright support?</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    JavaScript/TypeScript (primary), Python, Java, and C#. TypeScript has the most features and community support.
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Q: What is a BrowserContext?</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    An isolated browser session like incognito mode - has its own cookies, localStorage, sessionStorage. Multiple contexts can run simultaneously. Use one context per user/role in tests.
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Q: What does auto-waiting do?</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Before any action (click, fill, etc.), Playwright waits for the element to be visible, stable (not animating), enabled, and not obscured. Eliminates most explicit wait needs.
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Q: Why is getByRole() preferred for locators?</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    It uses ARIA roles and accessible names, making tests resilient to HTML changes and validating accessibility. It&apos;s the most stable and semantically meaningful locator.
                  </p>
                </div>
              </div>
            </div>

            <hr className="border-gray-200 dark:border-gray-700" />

            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Intermediate Level Questions</h2>
              
              <div className="space-y-4">
                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Q: What is POM and why use it?</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Page Object Model is a design pattern where each page has a dedicated class with locators and actions. Benefits: reusability, maintainability, single place to update when UI changes, better readability.
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Q: What is storageState() and when to use it?</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Saves cookies + localStorage + sessionStorage as JSON. Use to reuse authentication across tests - login once in a setup project, save state, load it in all tests. Avoids repeated login (saves seconds per test).
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Q: Soft vs hard assertions?</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Hard assertions (expect) stop the test immediately on first failure. Soft assertions (expect.soft) record failures but continue - allowing you to collect multiple failures in one test run.
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Q: How to handle file downloads?</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Wrap trigger and event listener in Promise.all: const [dl] = await Promise.all([ page.waitForEvent(&apos;download&apos;), page.click(&apos;#download&apos;) ]); Then dl.path() or dl.saveAs() to save.
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Q: How to handle auth for large test suites?</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Create a setup project (auth.setup.ts) that logs in and saves storageState. All test projects list it as a dependency and load the saved JSON. Login runs once for the entire suite.
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Q: What is tracing?</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Playwright records every action, DOM snapshot, and network request as a trace. Enable via trace: &apos;on-first-retry&apos;. View with: npx playwright show-trace trace.zip. Essential for debugging CI failures.
                  </p>
                </div>
              </div>
            </div>

            <hr className="border-gray-200 dark:border-gray-700" />

            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Advanced Level Questions</h2>
              
              <div className="space-y-4">
                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Q: Explain Playwright&apos;s architecture</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Uses CDP for Chromium, custom protocol for Firefox, WebKit&apos;s remote inspection protocol. Communicates via WebSocket. Launches browsers as subprocesses. Can run remote browser servers. No HTTP round-trips like Selenium WebDriver.
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Q: What is test sharding?</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Splits suite across CI machines: --shard=1/4, 2/4, etc. Each machine runs its portion. Combine with: npx playwright merge-reports ./blobs --reporter html. Dramatically reduces total CI time.
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Q: How to implement a custom reporter?</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Implement the Reporter interface: onBegin(), onTestBegin(), onTestEnd(), onEnd(). Register: reporter: [&apos;./my-reporter.ts&apos;] in config. Useful for sending results to dashboards or integrations.
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Q: What is expect.poll()?</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Retries a custom function until it returns the expected value:{' '}
                    <code>await expect.poll(async () =&gt; getStatus(), {'{'} timeout: 30000 {'}'}).toBe(&apos;complete&apos;)</code>.{' '}
                    Great for eventually consistent operations.
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Q: What is HAR format in Playwright?</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    HTTP Archive - records all network traffic. Use await context.routeFromHAR(&apos;./rec.har&apos;) to replay recorded traffic. Enables stable offline testing or deterministic network mocking.
                  </p>
                </div>
              </div>
            </div>

            <hr className="border-gray-200 dark:border-gray-700" />

            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Scenario-Based Questions</h2>
              
              <div className="space-y-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-6 rounded-lg">
                  <h3 className="font-bold text-blue-900 dark:text-blue-100 mb-2">❓ Test fails on CI but passes locally. How do you debug?</h3>
                  <ol className="list-decimal ml-5 space-y-2 text-blue-800 dark:text-blue-300">
                    <li>Enable trace: &apos;on-first-retry&apos; and download trace artifact from CI</li>
                    <li>Run with --workers=1 to rule out parallelism issues</li>
                    <li>Increase actionTimeout - CI machines are often slower</li>
                    <li>Verify browser version: npx playwright install --with-deps on CI</li>
                    <li>Check env variables are correctly set in CI secrets</li>
                    <li>Review if test has timing issues: replace all waitForTimeout with assertions</li>
                  </ol>
                </div>

                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-6 rounded-lg">
                  <h3 className="font-bold text-green-900 dark:text-green-100 mb-2">❓ How do you test a login flow with 2FA/OTP?</h3>
                  <ol className="list-decimal ml-5 space-y-2 text-green-800 dark:text-green-300">
                    <li>Configure test environment to use a fixed OTP (e.g., 123456) - most practical</li>
                    <li>Or fetch OTP from test email inbox via Mailhog/Mailinator API</li>
                    <li>Mock the OTP verification endpoint to always return success</li>
                    <li>For SMS OTP: use Twilio test credentials with a virtual number</li>
                  </ol>
                </div>

                <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 p-6 rounded-lg">
                  <h3 className="font-bold text-purple-900 dark:text-purple-100 mb-2">❓ How would you automate a multi-step checkout?</h3>
                  <ol className="list-decimal ml-5 space-y-2 text-purple-800 dark:text-purple-300">
                    <li>Use storageState for pre-authenticated user - skip login</li>
                    <li>Add items to cart via API (POST /cart/add) - skip UI setup</li>
                    <li>Test UI steps: shipping address, payment info, confirmation</li>
                    <li>Mock payment gateway to avoid real transactions</li>
                    <li>Assert order confirmation number in final step</li>
                    <li>Teardown: cancel order via API in afterEach</li>
                  </ol>
                </div>
              </div>
            </div>

            <hr className="border-gray-200 dark:border-gray-700" />

            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Interview Tips & Best Practices</h2>
              
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 p-8 rounded-lg space-y-4">
                <h3 className="font-bold text-yellow-900 dark:text-yellow-100 text-lg">🎯 Interview Tips</h3>
                <ul className="space-y-3 text-yellow-800 dark:text-yellow-300">
                  <li>✓ Always explain WHY you chose a solution, not just what you did</li>
                  <li>✓ Mention trade-offs: speed vs stability, POM complexity vs simplicity</li>
                  <li>✓ Show CI/CD integration knowledge - interviewers love this</li>
                  <li>✓ Discuss test pyramid: unit (70%) → integration (20%) → E2E (10%)</li>
                  <li>✓ Talk about metrics: execution time, pass rate, flakiness percentage</li>
                  <li>✓ Mention Playwright&apos;s trace viewer - shows deep debugging knowledge</li>
                  <li>✓ Explain how you handle test data - API setup vs UI setup</li>
                  <li>✓ Be ready to write code on whiteboard or shared screen</li>
                  <li>✓ Know validation vs verification in QA context</li>
                  <li>✓ Discuss how you prioritize which tests to automate first</li>
                </ul>
              </div>

              <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 p-8 rounded-lg space-y-4 mt-6">
                <h3 className="font-bold text-indigo-900 dark:text-indigo-100 text-lg">📝 Resume Tips</h3>
                <ul className="space-y-3 text-indigo-800 dark:text-indigo-300">
                  <li>✓ <strong>Quantify impact:</strong> &quot;Reduced regression suite time from 4hrs to 45min using parallel execution&quot;</li>
                  <li>✓ <strong>List technologies:</strong> Playwright, TypeScript, GitHub Actions, Allure, Docker, Jenkins</li>
                  <li>✓ <strong>Coverage metrics:</strong> &quot;Maintained 800+ automated tests across 3 environments&quot;</li>
                  <li>✓ <strong>Architecture:</strong> &quot;Designed POM framework adopted by 5-member QA team&quot;</li>
                  <li>✓ <strong>API testing:</strong> &quot;Implemented API contract tests using Playwright + AJV&quot;</li>
                  <li>✓ <strong>CI/CD:</strong> &quot;Integrated automation in GitHub Actions with Slack notifications&quot;</li>
                  <li>✓ <strong>Action verbs:</strong> Designed, Built, Optimized, Reduced, Increased, Led, Mentored</li>
                </ul>
              </div>
            </div>

            <hr className="border-gray-200 dark:border-gray-700" />

            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Quick Cheat Sheet</h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                  <p className="font-bold text-gray-900 dark:text-white mb-2">Navigation</p>
                  <pre className="text-xs bg-gray-900 text-gray-100 p-2 rounded">{`await page.goto(url);
await page.reload();
await page.goBack();
await page.waitForURL(pattern);`}</pre>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                  <p className="font-bold text-gray-900 dark:text-white mb-2">Best Locators</p>
                  <pre className="text-xs bg-gray-900 text-gray-100 p-2 rounded">{`getByRole('button', {name})
getByLabel('Email')
getByPlaceholder('...')
getByTestId('id')`}</pre>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                  <p className="font-bold text-gray-900 dark:text-white mb-2">Smart Waits</p>
                  <pre className="text-xs bg-gray-900 text-gray-100 p-2 rounded">{`await expect(el).toBeVisible();
await page.waitForResponse('**/api');
await page.waitForLoadState('networkidle');`}</pre>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                  <p className="font-bold text-gray-900 dark:text-white mb-2">Config Essentials</p>
                  <pre className="text-xs bg-gray-900 text-gray-100 p-2 rounded">{`baseURL: url,
fullyParallel: true,
workers: '50%',
retries: 2,
trace: 'on-first-retry'`}</pre>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Navigation */}
        <section className="py-12 px-4 sm:px-6 border-t border-gray-200 dark:border-gray-800">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/guides"
              className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition font-medium"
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