import { useState } from 'react'
import img6 from '../assets/img6.webp'
import img7 from '../assets/img7.avif'
import adobe from '../assets/adobe.svg'
import uber from '../assets/uber.svg'
import pepsico from '../assets/pepsico.avif'
import visa from '../assets/visa.svg'
import astrazeneca from '../assets/astrazeneca.svg'
import lenovo from '../assets/lenovo.svg'
import infinityImg from '../assets/img.png'

import people from '../assets/people.png'
import img9 from '../assets/img9.png';
function Hero() {
    const [activeTab, setActiveTab] = useState('IT')
    const [activeSlide, setActiveSlide] = useState(1)

    return (
        <div className='bg-[#0a2236] text-white'>

            {/* ===== SECTION 1: HERO ===== */}
            <section className='w-full px-6 md:px-12 py-12 md:py-20'>
                <div className='max-w-full mx-auto'>

                    {/* TOP ROW - Left heading + Right text + buttons */}
                    <div className='flex flex-col lg:flex-row gap-10 lg:gap-20 mb-8'>

                        {/* LEFT */}
                        <div className='w-full lg:w-1/2'>
                            <p className='text-xl font-bold tracking-widest text-white uppercase mb-4'>
                                Autonomous Workforce
                            </p>
                            <h1 className='text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-tight'>
                                <span className='text-[#63DF4E]'>Meet the AI workforce</span>
                                <br />
                                <span className='text-white'>that thinks and acts</span>
                            </h1>
                        </div>

                        {/* RIGHT */}
                        <div className='hidden w-full lg:w-1/3 lg:flex flex-col justify-end '>
                            <p className='text-base md:text-lg text-gray-200 mb-6'>
                                Scale your team with AI specialists that have the business <br /> context and governance to handle workflows end-to-end.
                            </p>
                            <div className='flex flex-col sm:flex-row gap-4'>
                                <button className='bg-[#22c55e] hover:bg-[#16a34a] text-white font-bold px-6 py-3 rounded-full transition-colors'>
                                    Learn More
                                </button>
                                <button className='flex items-center justify-center gap-2 border-2 border-white text-white font-semibold px-6 py-3 rounded-full hover:bg-white hover:text-[#0a2236] transition-colors'>
                                    <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                        <circle cx='12' cy='12' r='10' strokeWidth='2' />
                                        <path d='M10 8l6 4-6 4V8z' fill='currentColor' stroke='none' />
                                    </svg>
                                    Watch Broadcast
                                </button>
                            </div>
                        </div>

                    </div>

                    {/* SLIDER DOTS + PAUSE */}
                    <div className='flex items-center gap-3 mb-8'>
                        {[0, 1, 2, 3].map((i) => (
                            <button
                                key={i}
                                onClick={() => setActiveSlide(i)}
                                className={`transition-all ${activeSlide === i
                                    ? 'w-8 h-8 rounded-full border-2 border-[#22c55e] flex items-center justify-center'
                                    : 'w-4 h-4 rounded-full bg-white'
                                    }`}
                            >
                                {activeSlide === i && (
                                    <span className='w-4 h-4 rounded-full bg-white block' />
                                )}
                            </button>
                        ))}
                        {/* Pause icon */}
                        <button className='hover:opacity-100 transition-opacity ml-1'>
                            <svg className='w-5 h-5' fill='white' viewBox='0 0 24 24'>
                                <path d='M6 4h4v16H6zM14 4h4v16h-4z' />
                            </svg>
                        </button>
                    </div>

                    {/* BOTTOM ROW - Two images side by side */}
                    {/* IMAGES ROW - side by side on all screens */}
                    <div className='flex flex-row gap-4 items-start'>

                        {/* LEFT IMAGE */}
                        <div className='w-[75%] rounded-3xl overflow-hidden border border-white/10'>
                            <img
                                src={img6}
                                alt='AI Specialist Dashboard'
                                className='w-full object-contain'
                            />
                        </div>

                        {/* RIGHT IMAGE */}
                        <div className='w-[25%] rounded-3xl overflow-hidden lg:mt-20'>
                            <img
                                src={img7}
                                alt='AI Workforce Visual'
                                className='w-full object-contain'
                            />
                        </div>

                    </div>

                </div>
            </section>
            {/* ===== SECTION 2: COMPANIES + AI CONTROL TOWER ===== */}
            <section className='w-full px-6 md:px-12 py-16'>
                <div className='max-w-7xl mx-auto'>

                    {/* Heading */}
                    <h2 className='text-center text-white text-lg md:text-3xl font-bold mb-10'>
                        The world works with ServiceNow
                    </h2>

                    {/* Company logos */}
                    <div className='grid grid-cols-2 lg:flex flex-row justify-center pl-4 items-center gap-8 md:gap-12 lg:gap-16 mb-20 lg:pt-8'>
                        {[
                            { src: adobe, alt: 'Adobe' },
                            { src: uber, alt: 'Uber' },
                            { src: pepsico, alt: 'Pepsico' },
                            { src: visa, alt: 'Visa' },
                            { src: astrazeneca, alt: 'AstraZeneca' },
                            { src: lenovo, alt: 'Lenovo' },
                        ].map((company) => (
                            <img
                                key={company.alt}
                                src={company.src}
                                alt={company.alt}
                                className='h-8 md:h-10 lg:h-12 w-auto object-contain brightness-0 invert hover:opacity-80 transition-opacity cursor-pointer'
                            />
                        ))}
                    </div>

                    {/* AI Control Tower heading */}
                    <div className='text-center pt-12'>
                        <h2 className='text-2xl sm:text-1xl md:text-2xl lg:text-4xl font-extrabold leading-tight'>
                            <span className='text-[#63DF4E]'>ServiceNow is the AI control tower</span>
                            <br />
                            <span className='text-white'>for business reinvention</span>
                        </h2>
                    </div>

                </div>
            </section>

            {/* ===== SECTION 3: AI PLATFORM ===== */}
            <section className='w-full bg-[#001d3d] flex justify-center py-10'>
                <img
                    src={img9}
                    alt='AI Platform'
                    className='w-full md:w-[80%] lg:w-[60%] h-auto object-contain px-4'
                />
            </section>
            {/* ===== SECTION 4: TABS SECTION ===== */}
            <section className='w-full py-8 px-6 md:px-12'>
                <div className='mx-auto'>

                    {/* Tab buttons */}
                    <div className='bg-[#0d1f2d] rounded-full flex overflow-x-auto gap-2 p-2 mb-16 scrollbar-hide'>
                        {['IT', 'CRM', 'Employee Experience', 'Risk and Security', 'App Development'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-6 py-8 rounded-full text-xl font-semibold whitespace-nowrap transition-all flex-1 ${activeTab === tab
                                        ? 'bg-white text-black'
                                        : 'text-white hover:text-white'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Tab content */}
                    <div className='flex flex-col lg:flex-row gap-10 items-center'>

                        {/* LEFT - Text */}
                        <div className='w-full lg:w-[45%]'>
                            <h3 className='text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight'>
                                The best incident is the one that never happens
                            </h3>
                            <p className='text-white text-base md:text-lg mb-8'>
                                Shift from reactive management to Autonomous IT. Anticipate, resolve, and secure issues before they disrupt the business.
                            </p>
                            <button className='bg-[#22c55e] hover:bg-[#16a34a] text-white font-bold px-8 py-4 rounded-full transition-colors mb-10 text-xl'>
                                Build Autonomous IT
                            </button>
                            <div className='flex flex-col gap-4 mt-2'>
                                {['IT Service Management', 'IT Operations Management', 'IT Asset Management', 'Strategic Portfolio Management'].map((link) => (
                                    <a key={link} href='#' className='flex items-center gap-3 text-white hover:underline font-semibold text-xl md:text-lg'>
                                        <span className='text-2xl text-green'>→</span>
                                        {link}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* RIGHT - Card + gradient parabola + Person */}
                        <div className='w-full lg:w-[45%] relative min-h-[500px]'>

                            {/* Parabola gradient background */}
                            <div
                                className='absolute inset-0 rounded-3xl'
                                style={{
                                    background: 'radial-gradient(ellipse at 60% 40%, #1a6b8a 0%, #0d4a6e 30%, transparent 70%)',
                                }}
                            />

                            {/* Incident card */}
                            <div className='relative z-10 w-[85%] mx-auto mt-4'>

                                {/* Card header - teal gradient */}
                                <div
                                    className='rounded-t-2xl px-6 py-4 flex items-center gap-3'
                                    style={{
                                        background: 'linear-gradient(135deg, #0d4a6e 0%, #1a8a7a 100%)',
                                    }}
                                >
                                    <span className='text-[#22c55e] text-xl'>✦</span>
                                    <h4 className='text-white font-bold text-lg md:text-xl'>
                                        Incident summarized by AI agents
                                    </h4>
                                </div>

                                {/* Card body */}
                                <div className='bg-white rounded-b-2xl p-6'>

                                    {/* Issue */}
                                    <div className='flex items-start gap-4 mb-6 pb-4 border-b border-gray-100'>
                                        <div className='w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center shrink-0'>
                                            <svg className='w-6 h-6 text-gray-500' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-5l-2-2H5a2 2 0 00-2 2z' />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className='font-bold text-gray-900 text-base'>Issue</p>
                                            <p className='text-gray-500 text-sm mt-1'>Employee is facing an issue with the Rewards Processing application.</p>
                                        </div>
                                    </div>

                                    {/* Actions taken */}
                                    <p className='font-bold text-gray-900 text-base mb-4'>Actions Taken</p>
                                    <div className='flex flex-col gap-3'>
                                        <div className='bg-blue-50 border-l-4 border-blue-400 rounded-lg p-4'>
                                            <p className='font-semibold text-gray-800 text-sm'>Issue escalated</p>
                                            <p className='text-gray-500 text-xs mt-1'>Issue was escalated to IT to investigate.</p>
                                        </div>
                                        <div className='bg-yellow-50 border-l-4 border-yellow-400 rounded-lg p-4'>
                                            <p className='font-semibold text-gray-800 text-sm'>Restart application</p>
                                            <p className='text-gray-500 text-xs mt-1'>Restarting the application was suggested.</p>
                                        </div>
                                    </div>

                                    {/* Bottom icons */}
                                    <div className='flex items-center gap-6 mt-6 pt-4 border-t border-gray-100'>
                                        <button className='text-gray-400 hover:text-gray-600'>
                                            <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5' />
                                            </svg>
                                        </button>
                                        <button className='text-gray-400 hover:text-gray-600'>
                                            <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018a2 2 0 01.485.06l3.76.94m-7 10v5a2 2 0 002 2h.095c.5 0 .905-.405.905-.905 0-.714.211-1.412.608-2.006L17 13V4m-7 10h2' />
                                            </svg>
                                        </button>
                                        <button className='text-gray-400 hover:text-gray-600 ml-auto'>
                                            <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z' />
                                            </svg>
                                        </button>
                                        <button className='text-gray-400 hover:text-gray-600'>
                                            <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Person image - bottom right circle */}
                            <div className='absolute bottom-0 right-0 w-46 h-36 md:w-62 md:h-72 rounded-full overflow-hidden border-4 border-[#22c55e] z-20'
                                style={{
                                    background: 'linear-gradient(135deg, #22c55e 0%, #1a8a7a 100%)',
                                }}
                            >
                                <img
                                    src={people}
                                    alt='Person'
                                    className='w-full h-full object-cover object-top scale-110'
                                />
                            </div>

                        </div>
                    </div>
                </div>
            </section>
            {/* ===== SECTION 5: AUTONOMOUS WORKFLOWS ===== */}
            <section className='w-full py-20 bg-[#001d3d] overflow-hidden'>

                {/* 1. Header Text - Always Centered */}
                <div className='text-center mb-10 px-4'>
                    <h2 className='text-[#3df476] font-bold text-3xl md:text-5xl tracking-tighter'>
                        Bring autonomous workflows
                    </h2>
                    <p className='text-white font-bold text-2xl md:text-5xl tracking-tighter'>
                        to every corner of your business
                    </p>
                </div>

                {/* 2. MAIN WRAPPER: This handles the stacking of Infinity + Cards */}
                <div className='relative flex flex-col items-center'>

                    {/* Infinity Image Container */}
                    <div className='relative w-full max-w-5xl aspect-[2/1] flex items-center justify-center'>
                        <img
                            src={infinityImg}
                            alt="Infinity Loop"
                            className='w-full h-full object-contain scale-110 md:scale-150'
                        />

                        {/* Central Pill - Absolute centered inside the loop */}
                        <div className='absolute z-10'>
                            <div className='bg-[#001d3d]/60 backdrop-blur-xl border border-white/20 rounded-full py-3 md:py-5 px-6 md:px-12 shadow-2xl'>
                                <p className='text-white font-bold text-[10px] sm:text-sm md:text-3xl lg:text-4xl whitespace-nowrap'>
                                    Data + AI + Workflows + Security
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* 3. THE CARDS: Overlapping the loop using negative top margin */}
                    {/* mx-auto centers the grid, -mt-20 pulls it UP into the infinity image */}
                    <div className="relative z-20 w-full mx-auto px-6 -mt-16 md:-mt-44">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                {
                                    label: "ANY DATA",
                                    title: "Sense",
                                    desc: "Your enterprise data contextualized in real-time. Now AI understands your business.",
                                    link: "Trust Every Insight"
                                },
                                {
                                    label: "ANY AI MODEL",
                                    title: "Decide",
                                    desc: "Any AI model, grounded in your rules and your data to make aligned decisions.",
                                    link: "Make Confident Decisions"
                                },
                                {
                                    label: "ANY WORKFLOW",
                                    title: "Act",
                                    desc: "Autonomous workflows execute across every department, turning AI insight into outcomes.",
                                    link: "Impact the Business"
                                },
                                {
                                    label: "ANY SYSTEM",
                                    title: "Govern",
                                    desc: "Built-in guardrails ensure every AI action is secure, compliant, and approved.",
                                    link: "Secure Systems and Devices"
                                }
                            ].map((card, i) => (
                                <div
                                    key={i}
                                    className="flex flex-col p-6 md:p-8 rounded-[24px] border border-white/10 bg-white/5 backdrop-blur-2xl hover:bg-white/10 transition-all duration-300 min-h-[260px] md:min-h-[320px] shadow-2xl group"
                                >
                                    <p className="text-white text-[15px] font-bold tracking-[0.2em] uppercase mb-3">
                                        {card.label}
                                    </p>
                                    <h3 className="text-white text-3xl md:text-4xl font-bold mb-4">
                                        {card.title}
                                    </h3>
                                    <p className="text-white text-base md:text-base leading-relaxed mb-6 flex-grow">
                                        {card.desc}
                                    </p>
                                    <button className="flex items-center gap-2 text-white font-bold text-base w-fit">
                                        <span className="border-b border-transparent group-hover:border-white transition-all">
                                            {card.link}
                                        </span>
                                        <span className="transition-transform group-hover:translate-x-1">→</span>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div >
    )
}

export default Hero