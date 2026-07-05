import { useState } from "react";
import useAuth from "../../Hooks/Context/useAuth.js";
const NAV_LINKS = ["Movies", "Stream", "TV Shows", "New & Hot", "Top Rated", "My List"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery]       = useState("");
  const [active, setActive] = useState("");
  const { logout } = useAuth();
  const handleLogout = () => {
    logout();
  }
  return (
  <>

      {/* ── PRIMARY NAVBAR ─────────────────────────── */}
      <div className="flex items-center justify-between
                  px-7 h-16 gap-4
                  bg-[#13131a] border-b border-white/[0.07]">

        {/* Logo */}
        <span className="font-black text-2xl tracking-widest
                      text-[#e63946] select-none shrink-0">
          MOVIEMAX
        </span>

        {/* Search bar */}
        <div className="relative flex-1 max-w-md">
          <svg
            className="absolute left-3.5 top-1/2 -translate-y-1/2
                        text-zinc-500 pointer-events-none"
            width="15" height="15" viewBox="0 0 24 24"
            fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>

          <input
            type="text"
            placeholder="Search movies, shows…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm
                        bg-white/[0.06] text-zinc-100
                        placeholder:text-zinc-500
                        border border-white/[0.07] rounded-full
                        outline-none
                        focus:border-[#e63946] focus:bg-white/[0.09]
                        transition-colors duration-200"
          />
        </div>

        {/* Hamburger */}
        <button
          onClick = {()=> setMenuOpen(!menuOpen)}
          className="flex flex-col gap-[5px] p-2
                      rounded-md cursor-pointer
                      hover:bg-white/[0.06]
                      transition-colors duration-150"
          aria-label="Menu"
        >
          <span className="block w-[22px] h-[2px] bg-zinc-100 rounded-sm" />
          <span className="block w-[22px] h-[2px] bg-zinc-100 rounded-sm" />
          <span className="block w-[22px] h-[2px] bg-zinc-100 rounded-sm" />
        </button>
        {menuOpen && 
        
          <div className="absolute top-16 right-0 w-42 bg-[#f5f5fa] border border-white/[0.07] rounded-md shadow-lg z-50">
            <li onClick={handleLogout} className="text-red-600 flex items-center gap-2 px-4 py-2 hover:text-black hover:font-bold cursor-pointer">LOGOUT <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
</svg>

            </li>
            <li className="text-black-600 flex items-center gap-2 px-4 py-2 hover:text-blue-700 hover:font-bold cursor-pointer">ADMIN PANEL</li>
          </div>
          
        }

      </div>

      {/* ── SECONDARY NAVBAR ───────────────────────── */}
      <div className="flex items-center gap-1 px-7 h-11
                  bg-[#0a0a0f] border-b border-white/[0.05]
                  overflow-x-auto [&::-webkit-scrollbar]:hidden">

        {NAV_LINKS.map((link) => (
          <span
            key={link}
            onClick={() => setActive(link)}
            className={`px-4 py-1.5 text-[13px] font-medium
                          rounded-md cursor-pointer
                          whitespace-nowrap select-none
                          transition-colors duration-150
                          ${active === link
                            ? "text-[#e63946] bg-[#e63946]/10"
                            : "text-zinc-500 hover:text-zinc-100 hover:bg-white/[0.05]"
                          }`}
          >
            {link}
          </span>
        ))}

      </div>

    </>
  );
}