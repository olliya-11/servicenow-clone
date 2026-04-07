import { useState } from 'react'
import { ThumbsUp, Bell, Monitor } from 'lucide-react'
import servicenowLogo from '../../assets/servicenow.svg'

function SignIn() {
    const [email, setEmail] = useState('')
    const [rememberMe, setRememberMe] = useState(false)

    return (
        <div className='min-h-screen flex flex-col'>

            {/* NAVBAR */}
            <nav className='bg-[#0d2d4e] w-full px-6 md:px-12 py-4'>
                <img
                    src={servicenowLogo}
                    className='h-5 md:h-6 w-auto'
                    alt='ServiceNow'
                />
            </nav>

            {/* HERO SECTION */}
            <section
                className='flex-1 w-full py-12 md:py-20 px-6 md:px-12'
                style={{ background: 'linear-gradient(135deg, #0d2d4e 0%, #0d4a3a 40%, #0a3d2e 70%, #1a5c3a 100%)' }}
            >
                <div className='max-w-full flex flex-col lg:flex-row gap-10 lg:gap-20 items-start'>

                    {/* LEFT */}
                    <div className='w-full lg:flex-1 text-white'>
                        <h1 className='text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-10 leading-tight'>
                            Get access to the latest tools and personalized content
                        </h1>

                        {/* Feature list */}
                        <div className='flex flex-col gap-8'>
                            <div className='flex items-start gap-4'>
                                <div className='w-12 h-12 shrink-0 flex items-center justify-center'>
                                    <ThumbsUp size={36} className='text-white' />
                                </div>
                                <p className='text-gray-200 text-base md:text-lg'>
                                    Your single identity across the ServiceNow digital ecosystem simplifies your experience
                                </p>
                            </div>
                            <div className='flex items-start gap-4'>
                                <div className='w-12 h-12 shrink-0 flex items-center justify-center'>
                                    <Bell size={36} className='text-white' />
                                </div>
                                <p className='text-gray-200 text-base md:text-lg'>
                                    Your personalized recommendations are based on your interest and priorities
                                </p>
                            </div>
                            <div className='flex items-start gap-4'>
                                <div className='w-12 h-12 shrink-0 flex items-center justify-center'>
                                    <Monitor size={36} className='text-white' />
                                </div>
                                <p className='text-gray-200 text-base md:text-lg'>
                                    Access your trials, downloads, and demos anytime
                                </p>
                            </div>
                        </div>

                        {/* FAQ link */}
                        <p className='text-white mt-12 text-sm md:text-xl'>
                            Need help?{' '}
                            <span className='text-[#22c55e] text-xl'>
                                Our FAQ can help
                            </span>
                        </p>
                    </div>

                    {/* RIGHT FORM CARD */}
                    <div className='w-full lg:w-[500px] shrink-0'>
                        <div className='bg-white rounded-2xl p-6 md:p-10 shadow-2xl'>

                            <h2 className='text-xl md:text-2xl font-bold text-gray-900 mb-2'>
                                Sign in with your ServiceNow ID
                            </h2>
                            <p className='text-sm text-gray-700 mb-6'>
                                New user?{' '}
                                <a href='#' className='text-[#0066cc] hover:underline font-medium'>
                                    Create an account
                                </a>
                            </p>

                            {/* Email Input */}
                            <div className='mb-4'>
                                <input
                                    type='email'
                                    placeholder='Business E-mail'
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className='w-full border border-gray-300 rounded px-4 py-3 text-sm text-gray-800 outline-none focus:border-[#0066cc] transition-colors bg-gray-50'
                                />
                            </div>

                            {/* Remember Me */}
                            <div className='flex items-center gap-3 mb-8'>
                                <input
                                    type='checkbox'
                                    id='rememberMe'
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    className='w-4 h-4 accent-[#0066cc] cursor-pointer'
                                />
                                <label htmlFor='rememberMe' className='text-sm text-gray-700 cursor-pointer'>
                                    Remember Me
                                </label>
                            </div>

                            {/* Continue Button */}
                            <div className='flex justify-end'>
                                <button className='bg-[#22c55e] hover:bg-[#16a34a] text-white font-bold px-10 py-3 rounded-lg transition-colors text-base'>
                                    Continue
                                </button>
                            </div>

                            {/* FAQ link */}
                            <div className='mt-8 text-center'>
                                <a href='#' className='text-[#0066cc] hover:underline text-sm'>
                                    Can't sign in? Our FAQ can help
                                </a>
                            </div>

                        </div>
                    </div>

                </div>
            </section>

        </div>
    )
}

export default SignIn