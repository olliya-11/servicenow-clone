import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Banner from './components/Banner'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Viewdemo from './components/sections/Viewdemo'
import SignIn from './components/sections/SignIn'


// Separate component so we can use useNavigate
function MainPage() {
  const navigate = useNavigate()

  return (
    <div>
      <Navbar />
      <Banner />
      <Hero />
      <Footer />
     
      {/* Fixed Contact + Demo Buttons */}
      <div className='hidden fixed bottom-16 right-6 z-50 md:flex flex-col gap-3'>

        {/* Contact - scrolls to navbar and opens Support */}
        <button
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' })
            // dispatch custom event to open Support menu
            window.dispatchEvent(new CustomEvent('openNavMenu', { detail: 'Support' }))
          }}
          className='flex items-center gap-2 bg-[#22c55e] hover:bg-[#16a34a] text-white font-semibold px-5 py-3 rounded-full shadow-lg transition-colors border-4 border-white'>
          <svg className='w-7 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z' />
          </svg>
          Contact
        </button>

        {/* Demo - goes to viewdemo page */}
        <button
          onClick={() => navigate('/viewdemo')}
          className='flex items-center gap-2 bg-[#22c55e] hover:bg-[#16a34a] text-white font-semibold px-5 py-3 rounded-full shadow-lg transition-colors border-4 border-white'>
          <svg className='w-7 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' />
          </svg>
          Demo
        </button>

      </div>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path='/' element={<MainPage />} />
      <Route path='/viewdemo' element={<Viewdemo />} />
      <Route path='/signin' element={<SignIn />} />
    </Routes>
  )
}

export default App