import { useState } from 'react'
import { ArrowRight, Database, Save, Palette } from 'lucide-react'

const HOSNOTE_URL = 'https://hosnote.vercel.app'

export default function HosnoteBanner({ onDismiss }) {
    const [show, setShow] = useState(true)

    const handleDismiss = () => {
        setShow(false)
        if (onDismiss) onDismiss()
    }

    if (!show) return null

    return (
        <div
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-blue-900/95 backdrop-blur-sm p-2 sm:p-4"
            role="alertdialog"
            aria-modal="true"
            aria-label="Important: We've switched to Hosnote"
        >
            <div className="relative w-full max-w-xs sm:max-w-md md:max-w-2xl mx-auto">
                {/* Close button */}
                <button
                    onClick={handleDismiss}
                    className="absolute top-1 right-1 sm:top-2 sm:right-2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
                    aria-label="Close banner"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>

                {/* Main banner card - blue branding matching app */}
                <div className="bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-2xl shadow-blue-900/60 border border-blue-500/30 relative overflow-hidden">
                    {/* Decorative accent elements */}
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent" />
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent" />

                    {/* Logo / Icon */}
                    <div className="flex items-center justify-center mb-3 sm:mb-4">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/20 rounded-lg sm:rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/10">
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                        </div>
                    </div>

                    {/* Headline */}
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tight mb-3 sm:mb-4 leading-tight text-center sm:text-left">
                        We&rsquo;ve Switched to <span className="text-blue-300">Hosnote</span>
                    </h2>

                    {/* Subheadline */}
                    <p className="text-blue-100 text-sm sm:text-base mb-5 sm:mb-7 leading-relaxed text-center sm:text-left">
                        4MyTeam has moved to <strong className="text-white">Hosnote</strong>. All patient tracking,
                        handover, and team coordination features are now available on our new platform.
                    </p>

                    {/* Benefits grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 mb-5 sm:mb-7">
                        <div className="bg-white/10 rounded-lg p-2 sm:p-3 border border-white/10">
                            <div className="w-6 h-6 sm:w-7 sm:h-7 bg-blue-400 rounded-lg flex items-center justify-center mb-1 sm:mb-2">
                                <Database size={12} sm:size={14} className="text-white" />
                            </div>
                            <h3 className="text-white font-bold text-xs sm:text-sm mb-0.5">Backup</h3>
                            <p className="text-blue-100 text-[10px] sm:text-xs leading-tight">Your data is backed up</p>
                        </div>
                        <div className="bg-white/10 rounded-lg p-2 sm:p-3 border border-white/10">
                            <div className="w-6 h-6 sm:w-7 sm:h-7 bg-blue-400 rounded-lg flex items-center justify-center mb-1 sm:mb-2">
                                <Save size={12} sm:size={14} className="text-white" />
                            </div>
                            <h3 className="text-white font-bold text-xs sm:text-sm mb-0.5">Old Notes</h3>
                            <p className="text-blue-100 text-[10px] sm:text-xs leading-tight">Your records remain</p>
                        </div>
                        <div className="bg-white/10 rounded-lg p-2 sm:p-3 border border-white/10">
                            <div className="w-6 h-6 sm:w-7 sm:h-7 bg-blue-400 rounded-lg flex items-center justify-center mb-1 sm:mb-2">
                                <Palette size={12} sm:size={14} className="text-white" />
                            </div>
                            <h3 className="text-white font-bold text-xs sm:text-sm mb-0.5">Better UI</h3>
                            <p className="text-blue-100 text-[10px] sm:text-xs leading-tight">Improved experience</p>
                        </div>
                    </div>

                    {/* CTA - Link to Hosnote */}
                    <a
                        href={HOSNOTE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto bg-blue-500 hover:bg-blue-400 text-white font-black py-3 sm:py-4 px-4 sm:px-6 rounded-xl shadow-lg shadow-blue-500/40 transition-all active:scale-95 flex items-center justify-center gap-1.5 sm:gap-2 text-sm sm:text-base border border-blue-300/50"
                    >
                        Visit Hosnote <ArrowRight size={14} sm:size={16} />
                    </a>

                    {/* Secondary dismiss button */}
                    <button
                        onClick={handleDismiss}
                        className="w-full sm:w-auto mt-3 sm:mt-4 bg-transparent hover:bg-white/10 text-blue-100 font-semibold py-2.5 sm:py-3 px-4 sm:px-6 rounded-xl transition-colors text-sm sm:text-base border border-white/20"
                    >
                        I&rsquo;ll switch later
                    </button>
                </div>
            </div>
        </div>
    )
}
