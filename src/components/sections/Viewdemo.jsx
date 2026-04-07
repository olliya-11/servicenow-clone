import { Search, Globe, Info } from 'lucide-react'
import { useState } from 'react'
import img from '../../assets/img.avif'
import img1 from '../../assets/img1.svg'
import img2 from '../../assets/img2.svg'
import img3 from '../../assets/img3.svg'
import img4 from '../../assets/img4.svg'
import img5 from '../../assets/img5.svg'
import servicenowLogo from '../../assets/servicenow.svg'
function Viewdemo() {
    const [email, setEmail] = useState('')
    const [createAccount, setCreateAccount] = useState(false)
    const [agreedTerms, setAgreedTerms] = useState(false)

    return (
        <div className='min-h-screen flex flex-col'>

            {/* SIMPLE NAVBAR */}
            <nav className='bg-[#0d2d4e] w-full px-6 md:px-12 py-4 flex items-center justify-between'>
                <img
                    src='https://www.servicenow.com/content/dam/servicenow-assets/images/naas/servicenow-header-logo-white.svg'
                    className='h-5 md:h-6 w-auto'
                    alt='ServiceNow'
                />
                <div className='flex items-center gap-4 md:gap-6'>
                    <Search size={18} className='text-gray-300 cursor-pointer hover:text-white' />
                    <Globe size={18} className='text-gray-300 cursor-pointer hover:text-white' />
                    <a href='#' className='text-[#00A3BA] text-sm md:text-base font-medium border-b-2 border-transparent hover:border-[#00A3BA] pb-1'>
                        Sign In
                    </a>
                </div>
            </nav>

            {/* HERO SECTION */}
            <section
                className='w-full py-12 md:py-20'
                style={{ background: 'linear-gradient(135deg, #0d2d4e 0%, #0d4a3a 40%, #0a3d2e 70%, #1a5c3a 100%)' }}
            >
                {/* removed max-w-7xl so it goes edge to edge, added pl-6 for slight breathing room */}
                <div className='w-full flex flex-col lg:flex-row gap-10 lg:gap-16 items-start  px-6 md:px-12'>

                    {/* LEFT */}
                    <div className='w-full lg:flex-1 text-white'>
                        <p className='text-xs font-bold tracking-widest text-gray-300 uppercase mb-4'>DEMOS</p>

                        <p className='text-3xl sm:text-4xl md:text-5xl tracking-tighter font-extrabold text-white mb-6 leading-tight'>
                            See how ServiceNow gets <br /> work done
                        </p>
                        <p className='text-base md:text-lg text-gray-200 mb-6 max-w-lg'>
                            Solve your biggest challenges with ServiceNow. Learn how with easy-to-follow demos from our demo library.
                        </p>
                        <ul className='space-y-3 mb-10'>
                            {[
                                'Watch real workflows move from request to resolution.',
                                'Learn how one platform connects your entire enterprise stack.',
                                'See AI execute tasks across any department.',
                            ].map((point) => (
                                <li key={point} className='flex items-start gap-3 text-gray-200 text-sm md:text-base'>
                                    <span className='mt-1 w-2 h-2 rounded-full bg-[#22c55e] shrink-0' />
                                    {point}
                                </li>
                            ))}
                        </ul>

                        {/* Image - increased width and height */}
                        <div className='w-full max-w-xl md:max-w-2xl mt-10'>
                            <img
                                src={img}
                                alt='AI Assistant'
                                className='w-full h-[300px] md:h-[400px] object-contain'
                            />
                        </div>
                    </div>
                    {/* RIGHT FORM CARD */}
                    <div className='w-full lg:w-[700px] shrink-0'>
                        <div className='bg-white rounded-2xl p-6 md:p-8 shadow-2xl lg:h-[450px]'>
                            <h2 className='text-lg md:text-2xl font-bold text-gray-900 mb-2'>
                                Browse our demo library
                            </h2>
                            <a href='#' className='text-[#0066cc] text-base hover:underline'>
                                Sign in to existing account.
                            </a>
                            <div className='mt-6 mb-4'>
                                <input
                                    type='email'
                                    placeholder='Business E-mail *'
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className='w-full border border-gray-300 rounded px-4 py-3 text-sm text-gray-800 outline-none focus:border-[#0066cc] transition-colors'
                                />
                            </div>
                            <div className='flex items-start gap-3 mb-4'>
                                <input
                                    type='checkbox'
                                    id='createAccount'
                                    checked={createAccount}
                                    onChange={(e) => setCreateAccount(e.target.checked)}
                                    className='mt-1 w-4 h-4 accent-[#0066cc] shrink-0 cursor-pointer'
                                />
                                <label htmlFor='createAccount' className='text-xs text-gray-700 leading-relaxed cursor-pointer flex items-start gap-1 flex-wrap'>
                                    I want to create a ServiceNow account, which allows me to sign in and see premium content without filling out another form.
                                    <Info size={14} className='text-gray-400 mt-0.5 shrink-0' />
                                </label>
                            </div>
                            <div className='flex items-start gap-3 mb-6'>
                                <input
                                    type='checkbox'
                                    id='agreedTerms'
                                    checked={agreedTerms}
                                    onChange={(e) => setAgreedTerms(e.target.checked)}
                                    className='mt-1 w-4 h-4 accent-[#0066cc] shrink-0 cursor-pointer'
                                />
                                <label htmlFor='agreedTerms' className='text-xs text-gray-700 leading-relaxed cursor-pointer'>
                                    I have read and agree to the{' '}
                                    <a href='#' className='text-[#0066cc] hover:underline'>ServiceNow Terms of Use</a>
                                    {' '}and understand that my personal information is processed in accordance with{' '}
                                    <a href='#' className='text-[#0066cc] hover:underline'>Privacy Statement</a>. *
                                </label>
                            </div>
                            <button className='bg-[#22c55e] hover:bg-[#16a34a] text-white font-bold px-6 py-3 rounded-full transition-colors text-base'>
                                Watch Demos
                            </button>
                            <p className='text-sm text-gray-500 mt-4'>
                                Form fields with an asterisk (*) are required.
                            </p>
                        </div>
                    </div>

                </div>
            </section>

            {/* COMPANIES SECTION */}
            <section className='bg-white py-12 md:py-16 px-6 md:px-12'>
                <div className='max-w-5xl mx-auto text-center'>
                    <h2 className='text-xl md:text-2xl font-bold text-gray-900 mb-10'>
                        Incredible companies work with ServiceNow
                    </h2>
                    <div className='flex flex-wrap justify-center items-center gap-8 md:gap-12'>
                        {[img1, img2, img3, img4, img5].map((logo, index) => (
                            <img
                                key={index}
                                src={logo}
                                alt={`Company ${index + 1}`}
                                className='h-10 md:h-12 w-auto object-contain transition-all'
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer className='bg-white border-t border-gray-200 px-6 md:px-12 py-6'>
                <div className='w-full'>

                    {/* Logo + Social Icons */}
                    <div className='flex flex-col md:flex-row justify-between items-center gap-4 mb-4'>

                        {/* Logo + Tagline */}
                        <div className='flex items-center gap-2'>
                            <img
                                src={servicenowLogo}
                                className='h-5 w-auto bg-black'
                                alt='ServiceNow'
                            />
                            <span className='text-gray-300 mx-1'>|</span>
                            <span className='text-sm text-gray-600 font-semibold'>The world works with ServiceNow™</span>
                        </div>

                        {/* Social Icons */}
                        <div className='flex items-center flex-wrap gap-4 sm:gap-3'>
                            {/* X */}
                            <a href='https://x.com/servicenow' target='_blank' rel='noopener noreferrer' className='text-gray-600 hover:text-black'>
                                <svg className='w-5 h-5 sm:w-4 sm:h-4' fill='currentColor' viewBox='0 0 24 24'>
                                    <path d='M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z' />
                                </svg>
                            </a>
                            <a href='https://www.youtube.com/servicenow' target='_blank' rel='noopener noreferrer' className='text-gray-600 hover:text-black'>
                                <svg className='w-5 h-5 sm:w-4 sm:h-4' fill='currentColor' viewBox='0 0 24 24'>
                                    <path d='M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' />
                                </svg>
                            </a>
                            <a href='https://www.linkedin.com/company/servicenow' target='_blank' rel='noopener noreferrer' className='text-gray-600 hover:text-black'>
                                <svg className='w-5 h-5 sm:w-4 sm:h-4' fill='currentColor' viewBox='0 0 24 24'>
                                    <path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' />
                                </svg>
                            </a>
                            <a href='https://www.facebook.com/servicenow' target='_blank' rel='noopener noreferrer' className='text-gray-600 hover:text-black'>
                                <svg className='w-5 h-5 sm:w-4 sm:h-4' fill='currentColor' viewBox='0 0 24 24'>
                                    <path d='M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' />
                                </svg>
                            </a>
                            <a href='https://www.instagram.com/servicenow' target='_blank' rel='noopener noreferrer' className='text-gray-600 hover:text-black'>
                                <svg className='w-5 h-5 sm:w-4 sm:h-4' fill='currentColor' viewBox='0 0 24 24'>
                                    <path d='M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z' />
                                </svg>
                            </a>
                            <a href='https://www.tiktok.com/@servicenow' target='_blank' rel='noopener noreferrer' className='text-gray-600 hover:text-black'>
                                <svg className='w-5 h-5 sm:w-4 sm:h-4' fill='currentColor' viewBox='0 0 24 24'>
                                    <path d='M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z' />
                                </svg>
                            </a>
                        </div>



                        {/* Bottom Links */}
                        <div className='flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#0066cc] mb-3'>
                            <a href='#' className='flex items-center gap-1 hover:underline'>
                                🌐 United States - Global ▾
                            </a>
                            <a href='#' className='hover:underline'>Site terms</a>
                            <a href='#' className='hover:underline'>GDPR</a>
                            <a href='#' className='hover:underline'>Privacy statement</a>
                            <a href='#' className='flex items-center gap-1 hover:underline'>
                                <svg className='w-9 h-5' viewBox='0 0 36 20' fill='none'>
                                    <rect width='36' height='20' rx='3' stroke='#cccccc' strokeWidth='1' fill='none' />
                                    <rect width='18' height='20' rx='3' fill='#ffffff' />
                                    <rect x='18' width='18' height='20' rx='0' fill='#0066cc' />
                                    <rect x='15' width='6' height='20' fill='#ffffff' />
                                    <rect x='18' width='3' height='20' fill='#0066cc' />
                                    <path d='M5 10 L8 13 L13 7' stroke='#0066cc' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' />
                                    <path d='M22 7 L27 13 M27 7 L22 13' stroke='white' strokeWidth='2' strokeLinecap='round' />
                                </svg>
                                Your privacy choices
                            </a>
                            <a href='#' className='hover:underline'>Cookie policy</a>
                            <a href='#' className='hover:underline'>Cookie preferences</a>
                            <a href='#' className='hover:underline'>Sitemap</a>
                            <a href='#' className='hover:underline'>Business continuity</a>
                            <a href='#' className='hover:underline'>Accessibility</a>
                        </div>

                        {/* Website feedback + Copyright */}
                        <div className='flex items-center gap-6'>
                            <a href='#' className='text-sm text-[#0066cc] hover:underline'>Website feedback</a>
                            <p className='text-sm text-gray-600'>© 2026 ServiceNow. All rights reserved.</p>
                        </div>

                    </div>
</div>
            </footer>

        </div>
    )
}

export default Viewdemo