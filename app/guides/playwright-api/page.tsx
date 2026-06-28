'use client'

import Link from 'next/link'
import Navigation from '../../components/Navigation'
import Footer from '../../components/Footer'
import { ArrowLeft } from 'lucide-react'

export default function PlaywrightAPIGuide() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a0e27] text-[#f0f4ff]">
      <Navigation />

      <main className="flex-grow pt-32">
        {/* Header */}
        <section className="px-4 sm:px-6 py-8 border-b border-gray-800">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/guides"
              className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 mb-6 transition"
            >
              <ArrowLeft size={18} />
              Back to Guides
            </Link>
            <h1 className="text-4xl sm:text-5xl font-bold mb-3">🎭 Playwright API Testing - Complete Guide</h1>
            <div className="flex gap-4 text-sm text-gray-400">
              <span>📅 Updated Jan 2025</span>
              <span>⏱️ Comprehensive Reference</span>
              <span className="px-3 py-1 bg-purple-900/30 text-purple-300 rounded-full">
                API Testing
              </span>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="px-4 sm:px-6 py-12">
          <div className="max-w-3xl mx-auto">
            <div className="space-y-8 text-gray-300">

              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Playwright APIRequestContext</h2>
                <p>
                  Playwright has a built-in HTTP client for API testing. No extra libraries needed — it's integrated into
                  the test framework and supports REST, GraphQL, file uploads/downloads, and full request interception.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-4">🌐 HTTP Request Methods</h2>
                <div className="space-y-4">
                  <div className="bg-gray-800 p-4 rounded">
                    <p className="font-bold text-white mb-2">GET - Fetch Data</p>
                    <pre className="bg-gray-900 text-gray-100 p-2 rounded text-sm overflow-x-auto">{`const res = await request.get('/users');
const res = await request.get('/users', {
  params: { page: 1, limit: 10 }
});`}</pre>
                  </div>

                  <div className="bg-gray-800 p-4 rounded">
                    <p className="font-bold text-white mb-2">POST - Create Resource</p>
                    <pre className="bg-gray-900 text-gray-100 p-2 rounded text-sm overflow-x-auto">{`const res = await request.post('/users', {
  data: {
    name: 'Jaykumar Yadav',
    email: 'jay@example.com',
    role: 'sdet'
  }
});`}</pre>
                  </div>

                  <div className="bg-gray-800 p-4 rounded">
                    <p className="font-bold text-white mb-2">PUT - Full Update</p>
                    <pre className="bg-gray-900 text-gray-100 p-2 rounded text-sm overflow-x-auto">{`const res = await request.put(\`/users/\${userId}\`, {
  data: {
    name: 'Updated Name',
    email: 'updated@example.com'
  }
});`}</pre>
                  </div>

                  <div className="bg-gray-800 p-4 rounded">
                    <p className="font-bold text-white mb-2">DELETE - Remove Resource</p>
                    <pre className="bg-gray-900 text-gray-100 p-2 rounded text-sm overflow-x-auto">{`const res = await request.delete(\`/users/\${userId}\`);
expect(res.status()).toBe(204);`}</pre>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-4">📦 Response Handling</h2>
                <div className="space-y-3 ml-4">
                  {[
                    { label: 'Status Code:', code: 'res.status(); // Returns number (200, 201, 404...)' },
                    { label: 'JSON Parsing:', code: 'const body = await res.json();' },
                    { label: 'Response Headers:', code: 'const headers = res.headers();' },
                    { label: 'Check Success:', code: 'if (res.ok()) // true if 200-299' },
                  ].map(({ label, code }) => (
                    <div key={label}>
                      <p className="font-bold text-white">{label}</p>
                      <code className="bg-gray-900 px-2 py-1 rounded text-sm block mt-1">{code}</code>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-4">✅ API Assertions</h2>
                <div className="space-y-3 ml-4">
                  {[
                    { label: 'Status Code Assertion:', code: "expect(res.status()).toBe(200);" },
                    { label: 'JSON Field Assertion:', code: "expect(body.name).toBe('Jay');" },
                    { label: 'Array Length:', code: "expect(body).toHaveLength(10);" },
                    // ✅ FIX: was {{ name: 'Jay' }} which rendered an object as React child → crash
                    { label: 'Partial Match:', code: "expect(body).toMatchObject({ name: 'Jay' });" },
                  ].map(({ label, code }) => (
                    <div key={label}>
                      <p className="font-bold text-white">{label}</p>
                      <code className="bg-gray-900 px-2 py-1 rounded text-sm block mt-1">{code}</code>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-4">🔐 Authentication</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-bold mb-2">Bearer Token</h3>
                    <pre className="bg-gray-900 text-gray-100 p-2 rounded text-sm overflow-x-auto">{`const res = await request.get('/protected', {
  headers: { 'Authorization': \`Bearer \${token}\` }
});`}</pre>
                  </div>
                  <div>
                    <h3 className="font-bold mb-2">Basic Auth</h3>
                    <pre className="bg-gray-900 text-gray-100 p-2 rounded text-sm overflow-x-auto">{`const creds = Buffer.from('user:password').toString('base64');
const res = await request.get('/secure', {
  headers: { 'Authorization': \`Basic \${creds}\` }
});`}</pre>
                  </div>
                  <div>
                    <h3 className="font-bold mb-2">API Key</h3>
                    <pre className="bg-gray-900 text-gray-100 p-2 rounded text-sm overflow-x-auto">{`const res = await request.get('/data', {
  headers: { 'x-api-key': process.env.API_KEY }
});`}</pre>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-4">📁 File Upload &amp; Download</h2>
                <div className="space-y-3 ml-4">
                  <div>
                    <p className="font-bold text-white">Upload File:</p>
                    <code className="bg-gray-900 px-2 py-1 rounded text-sm block mt-1">
                      {"await request.post('/upload', { multipart: { file: { name: 'report.pdf', ... } } });"}
                    </code>
                  </div>
                  <div>
                    <p className="font-bold text-white">Download File:</p>
                    <code className="bg-gray-900 px-2 py-1 rounded text-sm block mt-1">
                      {"const [download] = await Promise.all([page.waitForEvent('download'), page.click('#download')]);"}
                    </code>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-4">🎭 GraphQL Testing</h2>
                <div className="bg-gray-800 p-4 rounded">
                  <pre className="bg-gray-900 text-gray-100 p-2 rounded text-sm overflow-x-auto">{`const res = await request.post('/graphql', {
  data: {
    query: \`query GetUser($id: ID!) {
      user(id: $id) { id name email }
    }\`,
    variables: { id: '1' }
  }
});
expect((await res.json()).errors).toBeUndefined();`}</pre>
                </div>
              </div>

              <div className="bg-green-900/20 border border-green-800 p-6 rounded-lg">
                <h3 className="font-semibold text-green-100 mb-3">💡 Best Practices</h3>
                <ul className="space-y-2 text-green-300 text-sm">
                  <li>✓ Use environment variables for sensitive data (tokens, URLs)</li>
                  <li>✓ Create test data via API (faster than UI)</li>
                  <li>✓ Always use explicit assertions over implicit checks</li>
                  <li>✓ Handle both success &amp; error scenarios</li>
                  <li>✓ Use custom fixtures for reusable API contexts</li>
                  <li>✓ Validate response schema using AJV or Zod</li>
                  <li>✓ Extract &amp; reuse IDs from responses for chaining requests</li>
                </ul>
              </div>

            </div>
          </div>
        </section>

        {/* Navigation */}
        <section className="py-12 px-4 sm:px-6 border-t border-gray-800">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/guides"
              className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition font-medium"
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