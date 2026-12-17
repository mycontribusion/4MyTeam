import { ArrowRight, Moon, Sun, MessageCircle } from 'lucide-react'

export default function Header({ darkMode, toggleDarkMode, onFeedback, activePage, onPageChange }) {
    return (
        <header className="bg-blue-700 dark:bg-gray-900 text-white shadow-lg shadow-blue-900/30 dark:shadow-black/40 sticky top-0 z-30 transition-colors duration-300">
            <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between gap-3">
                {/* Logo/Menu + Title */}
                <div className="flex items-center gap-3 min-w-0">

                    <button
                        onClick={() => window.open('https://hosnote.vercel.app', '_blank')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-semibold shadow-lg shadow-blue-900/25 transition-all active:scale-95"
                        aria-label="Switch to Hosnote"
                        title="Switch to Hosnote"
                    >
                        <ArrowRight size={16} />
                        switch to hosnote
                    </button>
                </div>

                {/* Right side controls */}
                <div className="flex items-center gap-1.5 flex-shrink-0">
                    {/* Feedback button */}
                    <button
                        onClick={onFeedback}
                        className="p-2 rounded-xl hover:bg-white/10 transition-colors"
                        aria-label="Feedback & Contact"
                        title="Feedback & Contact"
                    >
                        <MessageCircle size={18} className="text-blue-200 dark:text-gray-400" />
                    </button>

                    {/* Dark mode toggle */}
                    <button
                        onClick={toggleDarkMode}
                        className="p-2 rounded-xl hover:bg-white/10 transition-colors"
                        aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                        title={darkMode ? 'Light mode' : 'Dark mode'}
                    >
                        {darkMode
                            ? <Sun size={18} className="text-yellow-300" />
                            : <Moon size={18} className="text-blue-200" />
                        }
                    </button>
                </div>
            </div>
        </header>
    )
}
