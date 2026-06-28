export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 py-12 px-4 sm:px-6 bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-indigo-950/20">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8 pb-8 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-slate-600 dark:text-slate-400">
              <li><a href="#about" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">About</a></li>
              <li><a href="#skills" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Skills</a></li>
              <li><a href="#projects" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Projects</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-4">Connect</h3>
            <ul className="space-y-2 text-slate-600 dark:text-slate-400">
              <li><a href="https://linkedin.com" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">LinkedIn</a></li>
              <li><a href="https://github.com" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">GitHub</a></li>
              <li><a href="mailto:email@example.com" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Email</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-4">Resources</h3>
            <ul className="space-y-2 text-slate-600 dark:text-slate-400">
              <li><a href="/guides" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Guides</a></li>
              <li><a href="#contact" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="text-center">
          <p className="text-slate-600 dark:text-slate-400 mb-2">
            © {currentYear} Jaykumar Yadav. All rights reserved.
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-500">
            
          </p>
        </div>
      </div>
    </footer>
  )
}
