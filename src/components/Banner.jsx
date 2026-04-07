import { MoveRight } from 'lucide-react'

function Banner() {
  return (
    <div className="w-full bg-[linear-gradient(90deg,#92E94B_0%,#45E1A0_40%,#26D1D2_85%,#23D0D6_100%)] min-h-[75px] flex items-start pt-2 px-6 overflow-hidden">

      {/* 1. Skip Button - hidden on small, visible on md+ */}
      <button className="hidden md:flex group border bg-[#62D84E] border-[#59a84b] text-[#002B2D] text-[15px] font-bold px-5 py-2 rounded-full items-center gap-2 hover:bg-[#62D84E] hover:text-white transition-colors">
        Skip to Main Content
        <MoveRight size={18} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform" />
      </button>

      {/* 2. Main Text - responsive text size */}
      <div className="ml-0 md:ml-10 mt-2 md:mt-6 w-full md:max-w-[700px]">
        <p className="text-[#002B2D] text-[13px] md:text-[17px] font-bold tracking-tight leading-tight">
          Three days can change everything. Join us at Knowledge 2026 and put AI to work for you.
        </p>
      </div>

      {/* 3. Register Button - hidden on small, visible on md+ */}
      <div className="hidden md:block ml-6 mt-6">
        <button className="border border-black/60 text-[#002B2D] text-[15px] font-bold px-5 py-1 rounded-full hover:bg-black/60 hover:text-white transition-colors">
          Register Now
        </button>
      </div>

    </div>
  )
}

export default Banner