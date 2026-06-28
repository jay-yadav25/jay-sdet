'use client'

import { Github, Linkedin, Mail, Phone } from 'lucide-react'
import Navigation from './components/Navigation'
import Footer from './components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="space-y-6 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 rounded-full">
            <span className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse"></span>
            <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">2+ Years QA Automation at Zeus Learning</span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold ">
            <span className="block text-slate-900 dark:text-white"></span>
            <span className="block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent leading-relaxed">QA Automation Engineer</span>
          </h1>

          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl ">
            Expert in Playwright, Selenium, and API testing. Specialized in WCAG 2.2 accessibility testing, BDD frameworks, and CI/CD integration. Building scalable test automation frameworks that reduce flaky tests and drive quality across enterprise applications.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a href="#contact" className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/40 hover:scale-105">
              Get in touch
            </a>
            <a href="#projects" className="px-8 py-4 border-2 border-slate-300 dark:border-slate-600 rounded-lg font-semibold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-300">
              View my work
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-blue-950/30 dark:via-indigo-950/30 dark:to-purple-950/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold mb-12 text-slate-900 dark:text-white">About me</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6 animate-slideInLeft">
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                QA Automation Engineer with 2+ years of hands-on experience at Zeus Learning. Specialized in functional, regression, and smoke testing for enterprise web applications. Expert in Playwright (JavaScript/TypeScript), Selenium WebDriver, and comprehensive API testing.
              </p>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                Proficient in test planning, defect lifecycle management, BDD/Cucumber frameworks, and agile collaboration. Deep expertise in WCAG 2.2 accessibility testing, REST API automation, and CI/CD pipeline integration. Passionate about building scalable, maintainable test solutions and mentoring junior QA engineers.
              </p>
              <div className="pt-4 border-t border-slate-300 dark:border-slate-700">
                <h3 className="font-bold text-xl mb-3 text-slate-900 dark:text-white">📚 Education</h3>
                <p className="text-slate-700 dark:text-slate-300 text-lg">
                  <strong>B.E. Mechanical Engineering</strong><br/>
                  Thakur College of Engineering &amp; Technology<br/>
                  <span className="text-indigo-600 dark:text-indigo-400 font-semibold">CGPA: 9.70 | Jun 2020 - May 2024</span>
                </p>
              </div>
            </div>

            <div className="space-y-6 animate-slideInRight">
              <div className="card-modern p-8">
                <h3 className="font-bold mb-4 text-xl text-indigo-600 dark:text-indigo-400">🎯 Core Expertise</h3>
                <ul className="space-y-3 text-slate-700 dark:text-slate-300">
                  <li className="flex gap-3">
                    <span className="text-indigo-600 font-bold">✓</span>
                    <span>Playwright &amp; Selenium automation frameworks</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-indigo-600 font-bold">✓</span>
                    <span>WCAG 2.2 &amp; accessibility testing automation</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-indigo-600 font-bold">✓</span>
                    <span>REST API testing &amp; validation</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-indigo-600 font-bold">✓</span>
                    <span>CI/CD &amp; GitHub Actions integration</span>
                  </li>
                </ul>
              </div>

              <div className="card-modern p-8">
                <h3 className="font-bold mb-4 text-xl text-indigo-600 dark:text-indigo-400">🏆 Certifications</h3>
                <ul className="space-y-2 text-slate-700 dark:text-slate-300">
                  <li className="flex gap-2">
                    <span className="text-purple-600">•</span>
                    <span>Playwright Automation Framework Certificate</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-600">•</span>
                    <span>Web Development - Internshala</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-600">•</span>
                    <span>Python Programming - IIT Bombay</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold mb-12 text-slate-900 dark:text-white">Technical Skills</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            {
              cat: 'Test Automation',
              items: ['Playwright (JS/TS)', 'Selenium WebDriver', 'Cucumber BDD'],
              icon: '🎭',
            },
            {
              cat: 'API & Backend Testing',
              items: ['REST APIs', 'Postman', 'API Automation'],
              icon: '🔌',
            },
            {
              cat: 'Languages & Tools',
              items: ['JavaScript/TypeScript', 'Python', 'Java'],
              icon: '💻',
            },
            {
              cat: 'Accessibility & QA',
              items: ['WCAG 2.2 Testing', 'Axe-core', 'Manual Testing'],
              icon: '♿',
            },
            {
              cat: 'CI/CD & DevOps',
              items: ['GitHub Actions', 'Docker', 'Git'],
              icon: '🚀',
            },
            {
              cat: 'Testing Methodologies',
              items: ['E2E Testing', 'Regression Testing', 'BDD/Gherkin'],
              icon: '📋',
            },
          ].map((skillGroup, i) => (
            <div
              key={i}
              className="card-modern p-6 animate-slideUp"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="text-3xl mb-3">{skillGroup.icon}</div>
              <h3 className="font-bold text-lg mb-4 text-slate-900 dark:text-white">
                {skillGroup.cat}
              </h3>
              <ul className="space-y-2">
                {skillGroup.items.map((item, j) => (
                  <li key={j} className="text-slate-700 dark:text-slate-300 flex items-center gap-2">
                    <span className="w-2 h-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 dark:from-cyan-950/30 dark:via-blue-950/30 dark:to-indigo-950/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold mb-12 text-slate-900 dark:text-white">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card-modern overflow-hidden animate-slideUp">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white">
                <h3 className="text-2xl font-bold">E-Learning Platform Automation</h3>
              </div>
              <div className="p-8 space-y-4">
                <p className="text-slate-700 dark:text-slate-300">
                  Comprehensive test automation framework with 80+ functional &amp; regression test cases using Playwright &amp; Cucumber BDD.
                </p>
                <div className="space-y-2">
                  <p className="font-semibold text-indigo-600 dark:text-indigo-400">Key Achievements:</p>
                  <ul className="text-slate-700 dark:text-slate-300 space-y-1 ml-4 text-sm">
                    <li>✓ WCAG accessibility testing - 100+ UI issues identified</li>
                    <li>✓ Test coverage improved by 70%</li>
                    <li>✓ Test flakiness reduced by 40%</li>
                    <li>✓ Manual testing time reduced by 50%</li>
                  </ul>
                </div>
                <div className="pt-4 flex gap-2 flex-wrap">
                  <span className="text-xs bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full font-medium">
                    Playwright
                  </span>
                  <span className="text-xs bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full font-medium">
                    Cucumber BDD
                  </span>
                  <span className="text-xs bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full font-medium">
                    WCAG
                  </span>
                </div>
              </div>
            </div>

            <div className="card-modern overflow-hidden animate-slideUp" style={{ animationDelay: '0.1s' }}>
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-8 text-white">
                <h3 className="text-2xl font-bold">API &amp; UI Test Suite</h3>
              </div>
              <div className="p-8 space-y-4">
                <p className="text-slate-700 dark:text-slate-300">
                  Production REST API testing suite with 50+ test cases using Playwright. Integrated with GitHub Actions CI/CD.
                </p>
                <div className="space-y-2">
                  <p className="font-semibold text-indigo-600 dark:text-indigo-400">Key Achievements:</p>
                  <ul className="text-slate-700 dark:text-slate-300 space-y-1 ml-4 text-sm">
                    <li>✓ 50+ API test cases developed</li>
                    <li>✓ Test coverage improved by 60%</li>
                    <li>✓ Production issues reduced by 30%</li>
                    <li>✓ Defect detection improved by 35%</li>
                  </ul>
                </div>
                <div className="pt-4 flex gap-2 flex-wrap">
                  <span className="text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-full font-medium">
                    Playwright
                  </span>
                  <span className="text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-full font-medium">
                    REST APIs
                  </span>
                  <span className="text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-full font-medium">
                    CI/CD
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold mb-12 text-slate-900 dark:text-white">Professional Experience</h2>
        <div className="space-y-8">
          <div className="border-l-4 border-indigo-600 pl-8 animate-slideUp">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">QA Automation Engineer</h3>
            <p className="text-lg font-semibold text-indigo-600 dark:text-indigo-400 mt-2">Zeus Learning, Mumbai</p>
            <p className="text-slate-600 dark:text-slate-400 mb-4">Jun 2024 - Present | 2+ Years</p>
            <ul className="space-y-3 text-slate-700 dark:text-slate-300">
              <li className="flex gap-3">
                <span className="text-indigo-600 font-bold">•</span>
                <span>Executed functional, regression, &amp; smoke testing across enterprise web applications</span>
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600 font-bold">•</span>
                <span>Designed &amp; maintained test plans with priority &amp; complexity estimates</span>
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600 font-bold">•</span>
                <span>Developed Playwright (JS/TS) automation scripts using Cucumber BDD</span>
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600 font-bold">•</span>
                <span>Built WCAG 2.2 accessibility testing framework covering 50+ success criteria</span>
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600 font-bold">•</span>
                <span>Integrated REST API calls in UI automation for test data setup</span>
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600 font-bold">•</span>
                <span>Built CI/CD pipelines using Docker &amp; GitHub Actions</span>
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600 font-bold">•</span>
                <span>Implemented Playwright network interception reducing flaky tests by 40%</span>
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600 font-bold">•</span>
                <span>Managed defect lifecycle in Jira with detailed reproduction steps</span>
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600 font-bold">•</span>
                <span>Mentored junior QA engineers on Playwright automation &amp; best practices</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-indigo-950/40 dark:via-purple-950/40 dark:to-pink-950/40">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-slate-900 dark:text-white">Let's connect</h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-12">
            Open to SDET opportunities &amp; quality engineering roles. Let's build better, faster test automation together.
          </p>

          <div className="flex justify-center gap-6 mb-12">
            <a
              href="https://linkedin.com/in/jaykumar-yadav-88918922a"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-white dark:bg-slate-800 rounded-lg border-2 border-slate-300 dark:border-slate-600 hover:border-indigo-600 dark:hover:border-indigo-400 hover:shadow-lg transition-all duration-300 hover:scale-110"
            >
              <Linkedin size={24} className="text-indigo-600" />
            </a>
            <a
              href="https://github.com/jay-yadav25"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-white dark:bg-slate-800 rounded-lg border-2 border-slate-300 dark:border-slate-600 hover:border-indigo-600 dark:hover:border-indigo-400 hover:shadow-lg transition-all duration-300 hover:scale-110"
            >
              <Github size={24} className="text-indigo-600" />
            </a>
            <a
              href="mailto:jaykumar.yadav0725@gmail.com"
              className="p-4 bg-white dark:bg-slate-800 rounded-lg border-2 border-slate-300 dark:border-slate-600 hover:border-indigo-600 dark:hover:border-indigo-400 hover:shadow-lg transition-all duration-300 hover:scale-110"
            >
              <Mail size={24} className="text-indigo-600" />
            </a>
            <a
              href="tel:+919370729713"
              className="p-4 bg-white dark:bg-slate-800 rounded-lg border-2 border-slate-300 dark:border-slate-600 hover:border-indigo-600 dark:hover:border-indigo-400 hover:shadow-lg transition-all duration-300 hover:scale-110"
            >
              <Phone size={24} className="text-indigo-600" />
            </a>
          </div>

          <div className="card-modern p-10 animate-slideUp bg-gradient-to-br from-indigo-100/50 to-purple-100/50 dark:from-indigo-900/40 dark:to-purple-900/40 border-2 border-indigo-200 dark:border-indigo-700">
            <div className="space-y-6">
              <div>
                <strong className="text-slate-900 dark:text-white text-lg block mb-2">📧 Email</strong>
                <span className="text-slate-700 dark:text-slate-300 text-lg font-medium">jaykumar.yadav0725@gmail.com</span>
              </div>
              <div className="h-px bg-gradient-to-r from-indigo-300 to-purple-300 dark:from-indigo-700 dark:to-purple-700"></div>
              <div>
                <strong className="text-slate-900 dark:text-white text-lg block mb-2">📱 Phone</strong>
                <span className="text-slate-700 dark:text-slate-300 text-lg font-medium">+91-9370729713</span>
              </div>
              <div className="h-px bg-gradient-to-r from-indigo-300 to-purple-300 dark:from-indigo-700 dark:to-purple-700"></div>
              <div>
                <strong className="text-slate-900 dark:text-white text-lg block mb-2">📍 Location</strong>
                <span className="text-slate-700 dark:text-slate-300 text-lg font-medium">Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
