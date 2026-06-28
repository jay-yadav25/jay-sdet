'use client'

import Link from 'next/link'
import Navigation from '../../components/Navigation'
import Footer from '../../components/Footer'
import { ArrowLeft } from 'lucide-react'

export default function AppiumGuide() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-grow pt-32">
        {/* Header */}
        <section className="px-4 sm:px-6 py-8 border-b border-gray-200 dark:border-gray-800">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/guides"
              className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 mb-6 transition"
            >
              <ArrowLeft size={18} />
              Back to Guides
            </Link>
            <h1 className="text-4xl sm:text-5xl font-bold mb-3">📱 Appium with Java - Complete Guide</h1>
            <div className="flex gap-4 text-sm text-gray-600 dark:text-gray-400">
              <span>📅 Updated Jan 2025</span>
              <span>⏱️ Comprehensive Reference</span>
              <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full">
                Mobile Testing
              </span>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="px-4 sm:px-6 py-12">
          <div className="max-w-3xl mx-auto prose dark:prose-invert">
            <div className="space-y-8 text-gray-700 dark:text-gray-300">
              
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">What is Appium?</h2>
                <p>
                  Appium is an open-source automation tool for mobile applications on Android and iOS. It allows you to test native apps, hybrid apps, and mobile web applications using WebDriver API.
                </p>
                <ul className="mt-4 space-y-2 ml-4">
                  <li>✓ <strong>Cross-platform:</strong> Works on Android &amp; iOS with same API</li>
                  <li>✓ <strong>Multiple languages:</strong> Java, Python, C#, JavaScript</li>
                  <li>✓ <strong>Non-invasive:</strong> No source code modification needed</li>
                  <li>✓ <strong>WebDriver compatible:</strong> Follows Selenium WebDriver protocol</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">🚀 Setup & Configuration</h2>
                <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg mb-4">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Maven Dependencies</h3>
                  <pre className="text-sm overflow-x-auto">
{`<dependency>
  <groupId>io.appium</groupId>
  <artifactId>java-client</artifactId>
  <version>8.6.0</version>
</dependency>`}
                  </pre>
                </div>

                <h3 className="font-bold text-lg mb-2">Android Setup</h3>
                <ul className="space-y-2 ml-4">
                  <li>✓ Install Android SDK</li>
                  <li>✓ Configure ANDROID_HOME environment variable</li>
                  <li>✓ Start emulator or connect physical device</li>
                  <li>✓ Verify with: adb devices</li>
                </ul>

                <h3 className="font-bold text-lg mb-2 mt-4">iOS Setup</h3>
                <ul className="space-y-2 ml-4">
                  <li>✓ Mac OS required</li>
                  <li>✓ Install Xcode Command Line Tools</li>
                  <li>✓ Install ios-deploy: npm install -g ios-deploy</li>
                  <li>✓ Configure simulator</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">🔍 Locator Strategies</h2>
                <div className="space-y-4">
                  <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded">
                    <p className="font-bold text-gray-900 dark:text-white mb-2">1. By.id (Resource ID)</p>
                    <pre className="bg-gray-900 text-gray-100 p-2 rounded text-sm">{`findElement(By.id("com.example:id/login_btn"))`}</pre>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded">
                    <p className="font-bold text-gray-900 dark:text-white mb-2">2. AppiumBy.accessibilityId</p>
                    <pre className="bg-gray-900 text-gray-100 p-2 rounded text-sm">{`findElement(AppiumBy.accessibilityId("Login Button"))`}</pre>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded">
                    <p className="font-bold text-gray-900 dark:text-white mb-2">3. By.xpath</p>
                    <pre className="bg-gray-900 text-gray-100 p-2 rounded text-sm">{`findElement(By.xpath("//android.widget.Button[@text='Login']"))`}</pre>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded">
                    <p className="font-bold text-gray-900 dark:text-white mb-2">4. AppiumBy.androidUIAutomator</p>
                    <pre className="bg-gray-900 text-gray-100 p-2 rounded text-sm">{`findElement(AppiumBy.androidUIAutomator(
  "new UiSelector().text(\\"Login\\").className(\\"android.widget.Button\\")"))`}</pre>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">⚡ Common Actions</h2>
                <div className="space-y-3 ml-4">
                  <div>
                    <p className="font-bold">Click / Tap:</p>
                    <code className="bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded">element.click();</code>
                  </div>
                  <div>
                    <p className="font-bold">Type Text:</p>
                    <code className="bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded">element.sendKeys("Hello");</code>
                  </div>
                  <div>
                    <p className="font-bold">Long Press:</p>
                    <code className="bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded">new TouchAction(driver).longPress(point(x, y)).perform();</code>
                  </div>
                  <div>
                    <p className="font-bold">Swipe:</p>
                    <code className="bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded">new TouchAction(driver).press(point(x1, y1)).moveTo(point(x2, y2)).release().perform();</code>
                  </div>
                  <div>
                    <p className="font-bold">Scroll:</p>
                    <code className="bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded">driver.executeScript("mobile: scroll", Map.of("direction", "down"));</code>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">✅ Assertions &amp; Waits</h2>
                <div className="space-y-3 ml-4">
                  <div>
                    <p className="font-bold">Hard Assertion:</p>
                    <code className="bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded text-sm">Assert.assertEquals(actual, expected);</code>
                  </div>
                  <div>
                    <p className="font-bold">Soft Assertion:</p>
                    <code className="bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded text-sm">SoftAssert sa = new SoftAssert(); sa.assertEquals(...); sa.assertAll();</code>
                  </div>
                  <div>
                    <p className="font-bold">Explicit Wait:</p>
                    <code className="bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded text-sm">new WebDriverWait(driver, 10).until(ExpectedConditions.visibilityOfElementLocated(By.id("element")));</code>
                  </div>
                  <div>
                    <p className="font-bold">Implicit Wait:</p>
                    <code className="bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded text-sm">driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));</code>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-6 rounded-lg">
                <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 Best Practices</h3>
                <ul className="space-y-2 text-blue-800 dark:text-blue-300 text-sm">
                  <li>✓ Use AppiumBy.accessibilityId for cross-platform locators</li>
                  <li>✓ Prefer explicit waits over implicit waits</li>
                  <li>✓ Use TestNG with @BeforeClass for setup</li>
                  <li>✓ Always call driver.quit() in @AfterClass</li>
                  <li>✓ Use Page Object Model for better maintainability</li>
                  <li>✓ Handle device-specific capabilities properly</li>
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
