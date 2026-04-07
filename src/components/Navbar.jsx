import { Search, Globe, ChevronDown, ChevronRight, Menu, X, ArrowRight } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import img1 from '../assets/img1.avif'


function Navbar() {

  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState(null)
  const navigate = useNavigate()

  const menuItems = ['Products', 'Industries', 'Learning', 'Support', 'Partners', 'Company']

  const handleMenuClick = (item) => {
    setActiveMenu(activeMenu === item ? null : item)
    if (mobileOpen) setMobileOpen(false)
  }

  const closeMenu = () => setActiveMenu(null)

  const handleViewDemo = () => {
    closeMenu()
    navigate('/viewdemo')
  }

  useEffect(() => {
    if (activeMenu) {
      document.body.style.overflow = 'hidden'
      // Also prevent horizontal scroll on body
      document.body.style.overflowX = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
      document.body.style.overflowX = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
      document.body.style.overflowX = 'unset'
    }
  }, [activeMenu])
  // Listen for contact button click
  useEffect(() => {
    const handleOpenMenu = (e) => {
      setActiveMenu(e.detail)
    }
    window.addEventListener('openNavMenu', handleOpenMenu)
    return () => window.removeEventListener('openNavMenu', handleOpenMenu)
  }, [])

  // Menu container: NO horizontal scroll allowed
  const menuClass = 'fixed top-[64px] left-0 w-full bg-[#0d2d4e] text-white z-40 shadow-2xl overflow-y-auto overflow-x-hidden max-h-[calc(100vh-64px)] md:h-[500px]'

  const CloseBtn = () => (
    <button
      onClick={closeMenu}
      className='w-8 h-8 bg-white rounded flex items-center justify-center hover:bg-gray-100 transition-colors shrink-0'
    >
      <X size={16} className='text-black' />
    </button>
  )

  const ViewDemoBar = () => (
    <div className='border-t border-gray-600 py-4 text-center sticky bottom-0 bg-[#0d2d4e] z-10'>
      <button
        onClick={handleViewDemo}
        className='text-[#00A3BA] text-sm font-semibold hover:underline'
      >
        View a Demo
      </button>
    </div>
  )

  return (
    <>
      <nav className='bg-[#0d2d4e] w-full px-4 sm:px-6 md:px-12 py-4 flex items-center justify-between relative z-50'>
        {/* Desktop Logo */}
        <div className='hidden md:flex items-center'>
          <img
            src='https://www.servicenow.com/content/dam/servicenow-assets/images/naas/servicenow-header-logo-white.svg'
            className='h-6 w-auto'
            alt='ServiceNow'
          />
        </div>

        {/* Mobile Logo */}
        <div className='flex md:hidden items-center'>
          <img
            src='https://www.servicenow.com/content/dam/servicenow-assets/images/naas/servicenow-header-logo-white.svg'
            className='h-4 w-auto'
            alt='ServiceNow'
          />
        </div>

        <ul className='hidden md:flex items-center mr-auto ml-10 gap-8'>
          {menuItems.map((item) => (
            <li key={item}>
              <button
                onClick={() => handleMenuClick(item)}
                className={`text-gray-300 text-base font-semibold hover:text-white flex items-center gap-1 tracking-wide border-b-2 pb-1 transition-colors ${activeMenu === item ? 'text-white border-[#22c55e]' : 'border-transparent hover:border-white'}`}
              >
                {item}
                <ChevronDown size={16} className={`transition-transform duration-200 ${activeMenu === item ? 'rotate-180' : ''}`} />
              </button>
            </li>
          ))}
        </ul>

        <div className='hidden md:flex items-center gap-6'>
          <Search size={18} className='text-gray-300 cursor-pointer hover:text-white' />
          <Globe size={18} className='text-gray-300 cursor-pointer hover:text-white' />
          <button onClick={() => navigate('/signin')} className='text-[#00A3BA] text-base font-medium'>
            Sign In
          </button>
          <a href='#' className='bg-[#62D84E] text-[#0d2d4e] text-base font-semibold px-8 py-2 rounded-full hover:bg-[#95ec86] transition-all'>
            Get Started
          </a>
        </div>

        <div className='flex md:hidden items-center gap-4'>
          <Search size={18} className='text-gray-300' />
          <a href='#' className='text-[#00A3BA] text-sm font-medium'>Sign In</a>
          <button onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={22} className='text-white' /> : <Menu size={22} className='text-white' />}
          </button>
        </div>
      </nav>

      {/* Overlay */}
      {activeMenu && (
        <div
          className='fixed inset-0 top-[64px] z-30'
          style={{
            backgroundColor: 'rgba(20, 60, 20, 0.16)',
            backdropFilter: 'blur(2px)',
            WebkitBackdropFilter: 'blur(2px)',
          }}
          onClick={closeMenu}
        />
      )}

      {/* ===== PRODUCTS MEGA MENU ===== */}
      {activeMenu === 'Products' && (
        <div className={menuClass}>
          {/* No max-width container, just full width with matching padding */}
          <div className='w-full px-4 sm:px-6 md:px-12 py-4 md:py-8'>
            <div className='flex flex-col md:flex-row gap-6 md:gap-8'>

              {/* LEFT SIDEBAR - no fixed width */}
              <div className='w-full md:w-1/4'>
                <div className='flex justify-between items-center md:block'>
                  <h2 className='text-2xl font-bold mb-4'>Products</h2>
                  <div className='md:hidden'>
                    <CloseBtn />
                  </div>
                </div>
                <div className='flex flex-col gap-1'>
                  {['Featured products', 'ServiceNow AI Platform', 'Demo Library'].map((item) => (
                    <button key={item} className='flex justify-between items-center px-3 py-2 rounded bg-[#1a3d5c] hover:bg-[#2d4a6a] text-left text-sm font-semibold break-words'>
                      {item} <ChevronRight size={16} className='shrink-0' />
                    </button>
                  ))}
                  <p className='text-xs text-gray-400 mt-4 mb-2 uppercase tracking-wider'>Solutions</p>
                  {['IT', 'CRM', 'Risk and Security', 'Employee Experience', 'App Development'].map((item) => (
                    <button key={item} className='flex justify-between items-center px-3 py-2 hover:bg-[#1a3d5c] rounded text-left text-sm break-words'>
                      {item} <ChevronRight size={16} className='shrink-0' />
                    </button>
                  ))}
                  <a href='#' className='text-[#22c55e] text-sm mt-4 flex items-center gap-1 hover:underline'>
                    View All Products <ArrowRight size={16} />
                  </a>
                </div>
              </div>

              <div className='hidden md:block w-px bg-gray-600'></div>

              {/* MIDDLE SECTION */}
              <div className='w-full md:flex-1 min-w-0'>
                <h3 className='text-xl font-bold mb-1'>Products</h3>
                <p className='text-gray-400 text-sm mb-4 break-words'>Unite people, processes, and systems with AI-powered products for all your workflows.</p>
                <button className='border border-white text-white text-sm px-5 py-2 rounded-full hover:bg-white hover:text-[#0d2d4e] transition-colors mb-6'>
                  See All Products
                </button>
                <p className='text-xs text-gray-400 uppercase tracking-wider mb-4'>Featured Products</p>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
                  {[
                    { title: 'AI Agents', desc: 'Take action with autonomous AI agents that work for you.' },
                    { title: 'IT Service Management', desc: 'Transform service management for productivity and ROI.' },
                    { title: 'ServiceNow AI Control Tower', desc: 'Connect strategy, governance, management, and performance for all your AI across the enterprise.' },
                    { title: 'IT Operations Management', desc: 'Deliver proactive digital operations with AIOps.' },
                    { title: 'Customer Service Management', desc: 'Empower self-service, boost agent productivity, and speed up resolution.' },
                    { title: 'Strategic Portfolio Management', desc: 'Gain insights to move from strategy to business outcomes.' },
                    { title: 'IT Asset Management', desc: 'Improve technology use and spend over the IT asset lifecycle.' },
                    { title: 'Governance, Risk, and Compliance', desc: 'Enable an integrated approach that builds operational resilience and mitigates risk.' },
                    { title: 'Security Operations', desc: 'Defend against security threats and attacks.' },
                    { title: 'Field Service Management', desc: 'Reduce field service costs and improve efficiency.' },
                    { title: 'HR Service Delivery', desc: 'Give employees instant answers, guidance, and fast issue resolution.' },
                    { title: 'EmployeeWorks', desc: 'Stop chasing what other AI tools should have finished.' },
                  ].map((product) => (
                    <div key={product.title} className='cursor-pointer hover:opacity-80 break-words'>
                      <h4 className='text-sm font-bold text-white'>{product.title}</h4>
                      <p className='text-xs text-gray-400 mt-1 break-words'>{product.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className='hidden md:block w-px bg-gray-600'></div>

              {/* RIGHT CARD */}
              <div className='w-full md:w-1/4'>
                <div className='border border-gray-500 rounded-lg p-5'>
                  <div className='hidden md:flex justify-end mb-2'>
                    <CloseBtn />
                  </div>
                  <h3 className='text-lg font-bold mb-3'>Meet the Autonomous Workforce</h3>
                  <p className='text-sm text-gray-300 mb-4 break-words'>The Autonomous Workforce is more than just isolated tasks. These AI specialists are assigned to roles, with business context and permissions to handle complex workflows end-to-end.</p>
                  <button className='border border-white text-white text-sm px-4 py-2 rounded-full hover:bg-white hover:text-[#0d2d4e] transition-colors'>Learn More</button>
                </div>
              </div>
            </div>
          </div>
          <ViewDemoBar />
        </div>
      )}

      {/* ===== INDUSTRIES MEGA MENU ===== */}
      {activeMenu === 'Industries' && (
        <div className={menuClass}>
          <div className='w-full px-4 sm:px-6 md:px-12 py-4 md:py-8'>
            <div className='flex justify-between items-start mb-6 flex-wrap gap-4'>
              <div className='flex-1 min-w-0'>
                <h2 className='text-2xl font-bold mb-2'>Industries</h2>
                <p className='text-gray-400 text-sm break-words'>Browse solutions to help you solve the complex business challenges unique to your industry.</p>
                <button className='mt-4 border border-white text-white text-sm px-5 py-2 rounded-full hover:bg-white hover:text-[#0d2d4e] transition-colors'>Learn More</button>
              </div>
              <div className='hidden md:block'>
                <CloseBtn />
              </div>
            </div>
            <hr className='border-gray-600 mb-6' />
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
              {[
                { title: 'Automotive', desc: 'Put your automotive operations into overdrive with a single AI platform.' },
                { title: 'Banking', desc: 'Future-proof your bank with one AI platform.' },
                { title: 'Consumer Packaged Goods', desc: 'Power your product growth and efficiency with a single AI platform.' },
                { title: 'Healthcare', desc: 'Fuel efficiency, reduce costs, and deliver quality care with a single AI platform.' },
                { title: 'Insurance', desc: 'Be the trusted carrier of choice with one AI platform.' },
                { title: 'Life Sciences', desc: 'Accelerate innovation, in and out of the lab, with one AI-powered platform.' },
                { title: 'Manufacturing', desc: 'Drive manufacturing efficiency with one AI platform.' },
                { title: 'Nonprofit', desc: 'Learn how to do more with less while making your nonprofit organization more agile and effective.' },
                { title: 'National Government', desc: 'Deliver secure experiences for civilian, defense, and intelligence IT workflows.' },
                { title: 'Retail', desc: 'Enhance retail experiences with AI-powered insights on a single AI platform.' },
                { title: 'Technology Providers', desc: 'Reimagine your XaaS lifecycle with a single AI platform.' },
                { title: 'Telecom', desc: 'Grow revenue, automate operations, and manage infrastructure on one AI platform.' },
              ].map((industry) => (
                <div key={industry.title} className='cursor-pointer hover:opacity-80 break-words'>
                  <h4 className='text-sm font-bold text-white'>{industry.title}</h4>
                  <p className='text-xs text-gray-400 mt-1 break-words'>{industry.desc}</p>
                </div>
              ))}
            </div>
            <div className='mt-6 flex justify-end md:hidden'>
              <CloseBtn />
            </div>
          </div>
          <ViewDemoBar />
        </div>
      )}

      {/* ===== LEARNING MEGA MENU ===== */}
      {activeMenu === 'Learning' && (
        <div className={menuClass}>
          <div className='w-full px-4 sm:px-6 md:px-12 py-4 md:py-8'>
            <div className='flex flex-col md:flex-row gap-6 md:gap-8'>
              <div className='w-full md:w-1/3'>
                <div className='flex justify-between items-center md:block'>
                  <h2 className='text-2xl font-bold mb-4'>Learning</h2>
                  <div className='md:hidden'>
                    <CloseBtn />
                  </div>
                </div>
                <div className='flex flex-col gap-1'>
                  {['ServiceNow University', 'Community', 'Developer Resources', 'Events', 'Customer Stories', 'Workflow: Insight for what matters'].map((item) => (
                    <button key={item} className='flex justify-between items-center px-3 py-2 rounded bg-[#1a3d5c] hover:bg-[#2d4a6a] text-left text-sm font-semibold break-words'>
                      {item} <ChevronRight size={16} className='shrink-0' />
                    </button>
                  ))}
                </div>
              </div>
              <div className='hidden md:block w-px bg-gray-600'></div>
              <div className='w-full md:flex-1 min-w-0'>
                <div className='flex justify-between items-start mb-4 flex-wrap gap-4'>
                  <div>
                    <h3 className='text-xl font-bold mb-1'>ServiceNow University</h3>
                    <p className='text-gray-400 text-sm mb-4 break-words'>Discover a playground for learning, designed to help develop the skills you need for an AI-driven world.</p>
                    <button className='border border-white text-white text-sm px-5 py-2 rounded-full hover:bg-white hover:text-[#0d2d4e] transition-colors'>Start Learning</button>
                  </div>
                  <div className='hidden md:block'>
                    <CloseBtn />
                  </div>
                </div>
                <hr className='border-gray-600 mb-6' />
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                  {[
                    { title: 'Training & Certification', desc: 'Explore ServiceNow certifications, career journeys, and expert programs—all designed to build your skills and elevate your career.' },
                    { title: 'Skill Your Team', desc: 'Upskill your teams with scalable, role-based training designed to help you reach your digital transformation goals faster.' },
                    { title: 'Skilling Programs', desc: 'Explore skilling programs at ServiceNow University, including RiseUp and partnerships that develop ServiceNow-skilled talent to meet rising ecosystem demands.' },
                  ].map((item) => (
                    <div key={item.title} className='cursor-pointer hover:opacity-80 break-words'>
                      <h4 className='text-sm font-bold text-white'>{item.title}</h4>
                      <p className='text-xs text-gray-400 mt-1 break-words'>{item.desc}</p>
                    </div>
                  ))}
                </div>
                <div className='mt-6 flex justify-end md:hidden'>
                  <CloseBtn />
                </div>
              </div>
            </div>
          </div>
          <ViewDemoBar />
        </div>
      )}

      {/* ===== SUPPORT MEGA MENU ===== */}
      {activeMenu === 'Support' && (
        <div className={menuClass}>
          <div className='w-full px-4 sm:px-6 md:px-12 py-4 md:py-8'>
            <div className='flex flex-col md:flex-row gap-6 md:gap-8'>
              <div className='w-full md:w-1/3'>
                <div className='flex justify-between items-center md:block'>
                  <h2 className='text-2xl font-bold mb-4'>Support</h2>
                  <div className='md:hidden'>
                    <CloseBtn />
                  </div>
                </div>
                <div className='flex flex-col gap-1'>
                  {['Customer Support', 'Documentation', 'Best Practices', 'MyNow', 'Customer Success', 'Platform Releases'].map((item) => (
                    <button key={item} className='flex justify-between items-center px-3 py-2 rounded bg-[#1a3d5c] hover:bg-[#2d4a6a] text-left text-sm font-semibold break-words'>
                      {item} <ChevronRight size={16} className='shrink-0' />
                    </button>
                  ))}
                </div>
              </div>
              <div className='hidden md:block w-px bg-gray-600'></div>
              <div className='w-full md:flex-1 min-w-0'>
                <div className='flex justify-between items-start mb-4 flex-wrap gap-4'>
                  <div>
                    <h3 className='text-xl font-bold mb-1'>Customer Support</h3>
                    <p className='text-gray-400 text-sm break-words'>Access your instances, manage tasks and explore self-service help all in one place.</p>
                  </div>
                  <div className='hidden md:block'>
                    <CloseBtn />
                  </div>
                </div>
                <hr className='border-gray-600 mb-6' />
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                  {[
                    { title: 'Community', desc: 'Connect with other customers to share tips, exchange resources, and solve problems together.' },
                    { title: 'Get support', desc: 'Discover answers, troubleshoot issues, and get expert help, all in our support center.' },
                  ].map((item) => (
                    <div key={item.title} className='cursor-pointer hover:opacity-80 break-words'>
                      <h4 className='text-sm font-bold text-white'>{item.title}</h4>
                      <p className='text-xs text-gray-400 mt-1 break-words'>{item.desc}</p>
                    </div>
                  ))}
                </div>
                <div className='mt-6 flex justify-end md:hidden'>
                  <CloseBtn />
                </div>
              </div>
            </div>
          </div>
          <ViewDemoBar />
        </div>
      )}

      {/* ===== PARTNERS MEGA MENU ===== */}
      {activeMenu === 'Partners' && (
        <div className={menuClass}>
          <div className='w-full px-4 sm:px-6 md:px-12 py-4 md:py-8'>
            <div className='flex justify-between items-start mb-6 flex-wrap gap-4'>
              <div className='flex-1 min-w-0'>
                <h2 className='text-2xl font-bold mb-2'>Partners</h2>
                <p className='text-gray-400 text-sm break-words'>Locate the partner you need, or explore the benefits of partnering with ServiceNow.</p>
                <button className='mt-4 border border-white text-white text-sm px-5 py-2 rounded-full hover:bg-white hover:text-[#0d2d4e] transition-colors'>Learn More</button>
              </div>
              <div className='hidden md:block'>
                <CloseBtn />
              </div>
            </div>
            <hr className='border-gray-600 mb-6' />
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
              {[
                { title: 'Find a partner', desc: 'Connect with a ServiceNow partner to reach your business goals.' },
                { title: 'Become a partner', desc: 'Join our partner ecosystem. Choose the partner paths that best fit your expertise and experience.' },
                { title: 'Partner awards', desc: 'Meet the global ServiceNow partners leading the way in innovation and value for our customers.' },
                { title: 'Partner portal', desc: 'Find tasks, alerts, and information you need, all in one place.' },
                { title: 'Partner applications', desc: 'Explore innovative apps that extend and complement the ServiceNow AI Platform.' },
              ].map((item) => (
                <div key={item.title} className='cursor-pointer hover:opacity-80 break-words'>
                  <h4 className='text-sm font-bold text-white'>{item.title}</h4>
                  <p className='text-xs text-gray-400 mt-1 break-words'>{item.desc}</p>
                </div>
              ))}
            </div>
            <div className='mt-6 flex justify-end md:hidden'>
              <CloseBtn />
            </div>
          </div>
          <ViewDemoBar />
        </div>
      )}

      {/* ===== COMPANY MEGA MENU ===== */}
      {activeMenu === 'Company' && (
        <div className={menuClass}>
          <div className='w-full px-4 sm:px-6 md:px-12 py-4 md:py-8'>
            <div className='flex flex-col md:flex-row gap-6 md:gap-8'>
              <div className='w-full md:flex-1 min-w-0'>
                <div className='flex justify-between items-start mb-6 flex-wrap gap-4'>
                  <div>
                    <h2 className='text-2xl font-bold mb-2'>Discover how the world works with ServiceNow</h2>
                    <p className='text-gray-400 text-sm break-words'>Bring AI Agents to every corner of your business.</p>
                    <button className='mt-4 border border-white text-white text-sm px-5 py-2 rounded-full hover:bg-white hover:text-[#0d2d4e] transition-colors'>Learn More</button>
                  </div>
                  <div className='hidden md:block'>
                    <CloseBtn />
                  </div>
                </div>
                <hr className='border-gray-600 mb-6' />
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                  {[
                    { title: 'Careers', desc: 'Make your next career move with the fastest growing enterprise software company.' },
                    { title: 'Investors', desc: 'Explore investor news and resources.' },
                    { title: 'ServiceNow AI Research', desc: 'Learn how we keep innovation moving forward through our AI research team, labs, and partnerships.' },
                    { title: 'Leadership', desc: 'Meet the ServiceNow leadership team.' },
                    { title: 'Locations', desc: 'See ServiceNow office locations around the world.' },
                    { title: 'Newsroom', desc: 'ServiceNow is making headlines. Find announcements, media kits, and more.' },
                    { title: 'Analyst Reports', desc: 'Get expert insights from top industry analysts on ServiceNow.' },
                    { title: 'Global impact', desc: 'Join us to foster a more sustainable, fair, and ethical world.' },
                    { title: 'Trust and compliance', desc: 'Learn the measures ServiceNow takes to keep your data secure and compliant.' },
                  ].map((item) => (
                    <div key={item.title} className='cursor-pointer hover:opacity-80 break-words'>
                      <h4 className='text-sm font-bold text-white'>{item.title}</h4>
                      <p className='text-xs text-gray-400 mt-1 break-words'>{item.desc}</p>
                    </div>
                  ))}
                </div>
                <div className='mt-6 flex justify-end md:hidden'>
                  <CloseBtn />
                </div>
              </div>
              <div className='hidden md:block w-1/3 shrink-0'>
                <img
                  src={img1}
                  className='w-full object-cover rounded-lg'
                  alt='Company'
                />
              </div>
            </div>
          </div>
          <ViewDemoBar />
        </div>
      )}

      {/* Mobile menu */}
      {mobileOpen && (
        <div className='md:hidden bg-[#0d2d4e] px-4 sm:px-6 pb-6 max-h-[calc(100vh-64px)] overflow-y-auto'>
          <ul className='flex flex-col gap-4'>
            {menuItems.map((item) => (
              <li key={item}>
                <button
                  onClick={() => handleMenuClick(item)}
                  className='text-gray-300 text-base font-semibold flex items-center justify-between py-2 border-b border-gray-700 w-full'
                >
                  {item} <ChevronDown size={16} className={`transition-transform duration-200 ${activeMenu === item ? 'rotate-180' : ''}`} />
                </button>
              </li>
            ))}
          </ul>
          <a href='#' className='block mt-6 bg-[#62D84E] text-center text-[#0d2d4e] font-semibold px-8 py-2 rounded-full'>
            Get Started
          </a>
        </div>
      )}
    </>
  )
}

export default Navbar