import { Link } from "react-router-dom";
import { useState } from "react";

export default function Home() {
    const [openFaq, setOpenFaq] = useState(null);

    const toggleFaq = (index) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    const faqs = [
        {
            question: "What is a disposable email?",
            answer: "A disposable email is a temporary email address that you can use to receive messages without revealing your personal email. It's perfect for signing up for services, avoiding spam, or protecting your privacy."
        },
        {
            question: "Do I need to sign up to use echoMail?",
            answer: "No signup is required! You can generate a disposable email instantly and start using it right away."
        },
        {
            question: "How long do disposable emails last?",
            answer: "Our disposable emails are temporary and browser sessions typically last for 24 hours (but can be configured for 48 hours, 3 days, or 7 days). You can create a new disposable email at any time."
        },
        {
            question: "Can I use the API for free?",
            answer: "Absolutely! Our API is free to use without requiring a signup or API token. Check out the documentation for more details on integration."
        },
        {
            question: "What happens to my emails after they expire?",
            answer: "Once a disposable email expires, all inbox messages are permanently deleted and cannot be recovered for privacy reasons."
        }
    ];

    return (
        <>
            <main className="flex items-center justify-center flex-col text-center px-4 min-h-screen glow glow-blue py-2 sm:py-3 md:py-6 lg:py-10 overflow-y-auto">
                <div className="animated animatedFadeInUp fadeInUp w-full">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-1 sm:mb-2 md:mb-3 lg:mb-6 text-white leading-tight">Private mail for <span className="text-blue-500">everyone</span>.</h1>
                    <p className="text-xs sm:text-sm md:text-base lg:text-xl text-gray-400 mb-3 sm:mb-4 md:mb-6 lg:mb-8">Create disposable, secure email addresses in seconds. No signup required.</p>

                    <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-5 md:mb-8 lg:mb-12">
                        <Link to="/mail" className="bg-blue-600 text-white font-semibold py-1.5 sm:py-2 md:py-2.5 lg:py-3 px-3 sm:px-4 md:px-5 lg:px-6 text-xs sm:text-sm md:text-base rounded-lg sm:rounded-xl hover:bg-blue-700 transition">Get Started</Link>
                        <Link to="/api" className="border border-white/20 text-gray-300 font-semibold py-1.5 sm:py-2 md:py-2.5 lg:py-3 px-3 sm:px-4 md:px-5 lg:px-6 text-xs sm:text-sm md:text-base rounded-lg sm:rounded-xl hover:bg-white/10 transition">View Docs</Link>
                    </div>

                    <div className="w-full max-w-2xl mx-auto bg-white/5 border border-white/10 rounded-lg sm:rounded-2xl overflow-hidden text-xs sm:text-sm">
                        <div className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 md:px-4 lg:px-5 py-1 sm:py-1.5 md:py-2 border-b border-white/10">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-3 sm:size-3.5 md:size-4 text-gray-500 flex-shrink-0">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                            </svg>

                            <span className="text-xs font-mono text-gray-500 truncate">kgrmibo@{window.location.host}</span>
                        </div>
                        <div className="divide-y divide-white/5 text-left max-h-32 sm:max-h-40 md:max-h-48 overflow-y-auto">
                            <div className="px-2 sm:px-3 md:px-4 lg:px-5 py-1 sm:py-1.5 md:py-2 hover:bg-white/5 transition">
                                <div className="font-semibold text-white text-xs">Confirm your email address</div>
                                <div className="text-xs text-gray-500 truncate">no-reply@spotify.com • 2 min ago</div>
                            </div>
                            <div className="px-2 sm:px-3 md:px-4 lg:px-5 py-1 sm:py-1.5 md:py-2 hover:bg-white/5 transition">
                                <div className="font-semibold text-white text-xs">Extra 10% off just for YOU - welcome to AE!</div>
                                <div className="text-xs text-gray-500 truncate">ae@e.ae.com • 15 min ago</div>
                            </div>
                            <div className="px-2 sm:px-3 md:px-4 lg:px-5 py-1 sm:py-1.5 md:py-2 hover:bg-white/5 transition">
                                <div className="font-semibold text-white text-xs">Welcome to your free trial of Target Circle 360 🎉</div>
                                <div className="text-xs text-gray-500 truncate">orders@oe.target.com • 1 hr ago</div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-3 md:gap-4 lg:gap-8 mt-2 sm:mt-3 md:mt-5 lg:mt-10 text-xs text-gray-500 px-5">
                        <div className="flex items-center gap-1.5">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-3 sm:size-3.5 md:size-4 text-blue-500">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                            </svg>

                            Expires automatically
                        </div>

                        <div className="flex items-center gap-1.5">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-3 sm:size-3.5 md:size-4 text-blue-500">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5V6.75a4.5 4.5 0 1 1 9 0v3.75M3.75 21.75h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H3.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                            </svg>

                            100% open source
                        </div>

                        <div className="flex items-center gap-1.5">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-3 sm:size-3.5 md:size-4 text-blue-500">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m6.75 7.5 3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0 0 21 18V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v12a2.25 2.25 0 0 0 2.25 2.25Z" />
                            </svg>

                            Free API for devs!
                        </div>
                    </div>
                </div>
            </main>

            <div id="features" className="flex flex-col items-center justify-center pt-38 scroll-mt-[90px]">
                <h1 className="text-5xl font-bold text-white mb-12 px-5">Features</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl w-full px-4 md:px-8">
                    <div className="flex flex-col items-center text-center p-6 bg-white/5 border border-white/10 rounded-2xl">
                        <div className="w-16 h-16 bg-blue-600/20 text-blue-400 rounded-lg flex items-center justify-center mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-8">
                                <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
                                <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
                            </svg>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-3">Disposable Emails</h3>
                        <p className="text-base text-gray-300">Generate disposable temporary emails instantly without signing up. Keep your personal email private and avoid unwanted newsletters, ads, and tracking.</p>
                    </div>

                    <div className="flex flex-col items-center text-center p-6 bg-white/5 border border-white/10 rounded-2xl">
                        <div className="w-16 h-16 bg-blue-600/20 text-blue-400 rounded-lg flex items-center justify-center mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-8">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
                            </svg>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-3">API Access</h3>
                        <p className="text-base text-gray-300">Integrate disposable emails directly into your apps and libraries. Access our free API with no signup or request token required.</p>
                    </div>

                    <div className="flex flex-col items-center text-center p-6 bg-white/5 border border-white/10 rounded-2xl">
                        <div className="w-16 h-16 bg-blue-600/20 text-blue-400 rounded-lg flex items-center justify-center mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-8">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                            </svg>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-3">Privacy First</h3>
                        <p className="text-base text-gray-300">We don't store your emails after your session ends. Your privacy is guaranteed.</p>
                    </div>

                    <div className="flex flex-col items-center text-center p-6 bg-white/5 border border-white/10 rounded-2xl">
                        <div className="w-16 h-16 bg-blue-600/20 text-blue-400 rounded-lg flex items-center justify-center mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-8">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                            </svg>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-3">Open Source</h3>
                        <p className="text-base text-gray-300">Our code is fully open source under Apache 2.0. You can contribute or view it anytime on GitHub <a href="https://github.com/brianwalczak/echoMail" className="underline" target="_blank" rel="noopener noreferrer">here</a>.</p>
                    </div>
                </div>
            </div>

            <div id="how-it-works" className="flex flex-col items-center justify-center pt-38 scroll-mt-[50px]">
                <h1 className="text-5xl font-bold text-white mb-16 px-5">How It Works</h1>

                <div className="relative flex flex-col items-center w-full max-w-3xl px-4 md:px-8">
                    <div className="relative flex flex-col items-center text-center p-8 bg-white/5 border border-white/10 rounded-2xl mb-16 w-full">
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">1</div>

                        <h3 className="text-2xl font-semibold text-white mb-4 mt-6">Generate Email</h3>
                        <p className="text-base text-gray-300">Instantly create a disposable email address - no signup required.</p>
                    </div>

                    <div className="relative flex flex-col items-center text-center p-8 bg-white/5 border border-white/10 rounded-2xl mb-16 w-full">
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">2</div>

                        <h3 className="text-2xl font-semibold text-white mb-4 mt-6">Receive Emails</h3>
                        <p className="text-base text-gray-300">Messages arrive in your disposable inbox without exposing your real email to online services.</p>
                    </div>

                    <div className="relative flex flex-col items-center text-center p-8 bg-white/5 border border-white/10 rounded-2xl w-full">
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">3</div>

                        <h3 className="text-2xl font-semibold text-white mb-4 mt-6">Stay Private</h3>
                        <p className="text-base text-gray-300">Keep your personal inbox safe and avoid spam, tracking, and unwanted newsletters.</p>
                    </div>
                </div>
            </div>

            <div id="faq" className="flex flex-col items-center justify-center py-38">
                <h1 className="text-5xl font-bold text-white mb-12 px-5">Frequently Asked Questions</h1>

                <div className="w-full max-w-3xl px-4 md:px-8">
                    {faqs.map((faq, index) => (
                        <div key={index} className="mb-4">
                            <button className={`flex justify-between items-center w-full cursor-pointer p-6 border rounded-2xl transition text-left ${openFaq === index ? 'bg-blue-600/15 border-blue-500/30' : 'bg-white/5 border-white/10 hover:bg-white/8'}`} onClick={() => toggleFaq(index)}>
                                <h3 className="text-xl font-semibold text-white">{faq.question}</h3>

                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className={`size-6 text-blue-500 transform transition-transform ${openFaq === index ? 'rotate-180' : ''}`}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                </svg>
                            </button>

                            {openFaq === index && (
                                <div className="px-6 py-5 border-x border-b border-blue-500/20 rounded-b-2xl -mt-4 pt-6 bg-gray-900/50">
                                    <p className="text-base text-gray-400 leading-relaxed mt-2">{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}