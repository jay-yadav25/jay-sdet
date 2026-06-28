'use client'

import Link from 'next/link'
import Navigation from '../components/Navigation'
import Footer from '../components/Footer'
import { ChevronRight } from 'lucide-react'

export default function GuidesPage() {
  const guides = [
    {
      title: 'Appium with Java',
      description: 'Complete guide to mobile test automation using Appium and Java. Learn locators, actions, assertions, waits, and best practices for Android &amp; iOS testing.',
      icon: '📱',
      link: '/guides/appium-java',
      tags: ['Mobile Testing', 'Java', 'Appium'],
      color: 'from-blue-600 to-cyan-600',
    },
    {
      title: 'Playwright API Testing',
      description: 'Master API testing with Playwright. Covers HTTP methods, authentication, response handling, GraphQL testing, file operations, and advanced patterns.',
      icon: '🎭',
      link: '/guides/playwright-api',
      tags: ['API Testing', 'Playwright', 'REST'],
      color: 'from-purple-600 to-pink-600',
    },
    {
      title: 'Playwright Interview Prep',
      description: 'Comprehensive interview guide with 80+ Q&amp;A covering basics to advanced topics. Includes scenario-based questions, coding examples, and practical tips.',
      icon: '💼',
      link: '/guides/playwright-interview',
      tags: ['Interview', 'Playwright', 'Reference'],
      color: 'from-indigo-600 to-purple-600',
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-grow pt-32">
        {/* Header */}
        <section className="px-4 sm:px-6 py-12 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-indigo-950/20 dark:via-purple-950/20 dark:to-pink-950/20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              📚 Learning Guides &amp; Resources
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-2">
              Comprehensive guides for test automation, mobile testing, and interview preparation
            </p>
            <p className="text-gray-500 dark:text-gray-400">
              Master the tools &amp; techniques used in enterprise QA automation
            </p>
          </div>
        </section>

        {/* Guides Grid */}
        <section className="px-4 sm:px-6 py-16 max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map((guide, idx) => (
              <Link key={idx} href={guide.link}>
                <div className="h-full card-modern overflow-hidden cursor-pointer group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  {/* Header */}
                  <div className={`bg-gradient-to-r ${guide.color} p-8 h-40 text-white`}>
                    <div className="text-4xl mb-3">{guide.icon}</div>
                    <h2 className="text-xl font-bold">{guide.title}</h2>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col justify-between h-72">
                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-4">
                      {guide.description}
                    </p>

                    {/* Tags */}
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {guide.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="text-xs px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* CTA */}
                      <div className="flex items-center text-indigo-600 dark:text-indigo-400 font-semibold group-hover:gap-3 gap-2 transition-all">
                        <span>Read Guide</span>
                        <ChevronRight size={18} className="group-hover:translate-x-1 transition" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section className="px-4 sm:px-6 py-16 bg-gray-50 dark:bg-gray-900/50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">
              Why These Guides?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-3">
                <div className="text-3xl">✨</div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Comprehensive</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  From basics to advanced topics. Every concept is explained with practical examples.
                </p>
              </div>
              <div className="space-y-3">
                <div className="text-3xl">🎯</div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Practical</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Real-world scenarios, best practices, and common pitfalls explained clearly.
                </p>
              </div>
              <div className="space-y-3">
                <div className="text-3xl">📈</div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Career Ready</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Interview prep, resume tips, and insights that will help you land SDET roles.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Start */}
        <section className="px-4 sm:px-6 py-16 max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-8 sm:p-12 rounded-xl">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">🚀 Quick Start</h2>
            <p className="mb-6 text-indigo-100">
              Pick a guide based on what you want to learn, read through the concepts, and practice with real examples. Each guide is designed to be read sequentially but can also be used as a reference.
            </p>
            <div className="space-y-3">
              <p className="flex gap-3">
                <span>1️⃣</span>
                <span>Choose a guide that matches your learning goal</span>
              </p>
              <p className="flex gap-3">
                <span>2️⃣</span>
                <span>Read through sections and understand concepts</span>
              </p>
              <p className="flex gap-3">
                <span>3️⃣</span>
                <span>Practice with code examples provided</span>
              </p>
              <p className="flex gap-3">
                <span>4️⃣</span>
                <span>Use as reference for interviews &amp; projects</span>
              </p>
            </div>
          </div>
        </section>

        {/* Resources Footer */}
        <section className="px-4 sm:px-6 py-12 border-t border-gray-200 dark:border-gray-800">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              All guides include best practices, code examples, and practical tips from real-world experience
            </p>
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              ← Back to Portfolio
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
