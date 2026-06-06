// import { useState } from 'react'

// const NAV_LINKS = [
//   { label: 'Home',      page: 'landing'   },
//   { label: 'Features',  page: 'features'  }, // scrolls in Module 2
//   { label: 'Templates', page: 'templates' },
// ]

// export default function Navbar({ currentPage, navigate }) {
//   const [mobileOpen, setMobileOpen] = useState(false)

//   const handleNavClick = (page) => {
//     navigate(page)
//     setMobileOpen(false)
//   }

//   return (
//     <header className="
//       fixed top-0 left-0 right-0 z-50 h-14
//       bg-surface-950/80 backdrop-blur-md
//       border-b border-white/[0.06]
//     ">
//       <div className="max-w-7xl mx-auto h-full px-5 flex items-center gap-4">

//         {/* ── Logo ── */}
//         <button
//           onClick={() => handleNavClick('landing')}
//           className="font-display font-bold text-[17px] text-gradient shrink-0 tracking-tight"
//         >
//           Abuzzz
//         </button>

//         {/* ── Desktop nav links ── */}
//         <nav className="hidden md:flex items-center gap-1 ml-2">
//           {NAV_LINKS.map(({ label, page }) => (
//             <button
//               key={page}
//               onClick={() => handleNavClick(page)}
//               className={`
//                 px-3 py-1.5 rounded-md text-sm transition-all duration-150
//                 ${currentPage === page
//                   ? 'text-white bg-white/8'
//                   : 'text-white/50 hover:text-white hover:bg-white/5'
//                 }
//               `}
//             >
//               {label}
//             </button>
//           ))}
//         </nav>

//         {/* ── Right-side CTAs ── */}
//         <div className="hidden md:flex items-center gap-2 ml-auto">
//           <button
//             onClick={() => handleNavClick('landing')}
//             className="btn-ghost text-sm py-1.5 px-3"
//           >
//             Log in
//           </button>
//           <button
//             onClick={() => handleNavClick('builder')}
//             className="btn-primary text-sm py-1.5 px-4"
//           >
//             Start Building
//           </button>
//         </div>

//         {/* ── Mobile hamburger ── */}
//         <button
//           className="ml-auto md:hidden p-1.5 rounded-md text-white/50 hover:text-white hover:bg-white/5 transition"
//           onClick={() => setMobileOpen(prev => !prev)}
//           aria-label="Toggle menu"
//         >
//           {mobileOpen ? (
//             <XIcon />
//           ) : (
//             <MenuIcon />
//           )}
//         </button>
//       </div>

//       {/* ── Mobile drawer ── */}
//       {mobileOpen && (
//         <div className="md:hidden bg-surface-900/95 backdrop-blur-md border-b border-white/[0.06] px-5 py-4 flex flex-col gap-2 animate-slide-up">
//           {NAV_LINKS.map(({ label, page }) => (
//             <button
//               key={page}
//               onClick={() => handleNavClick(page)}
//               className="text-left px-3 py-2 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/5 transition"
//             >
//               {label}
//             </button>
//           ))}
//           <div className="border-t border-white/[0.06] pt-3 mt-1 flex flex-col gap-2">
//             <button
//               className="btn-ghost w-full justify-center"
//               onClick={() => handleNavClick('landing')}
//             >
//               Log in
//             </button>
//             <button
//               className="btn-primary w-full justify-center"
//               onClick={() => handleNavClick('builder')}
//             >
//               Start Building
//             </button>
//           </div>
//         </div>
//       )}
//     </header>
//   )
// }

// // ── Inline icon components (no dep needed) ──────────────────────────
// function MenuIcon() {
//   return (
//     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
//       <line x1="3" y1="6"  x2="21" y2="6"  />
//       <line x1="3" y1="12" x2="21" y2="12" />
//       <line x1="3" y1="18" x2="21" y2="18" />
//     </svg>
//   )
// }

// function XIcon() {
//   return (
//     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
//       <line x1="18" y1="6"  x2="6"  y2="18" />
//       <line x1="6"  y1="6"  x2="18" y2="18" />
//     </svg>
//   )
// }


import { useState } from 'react'

const NAV_LINKS = [
  { label: 'Home', page: 'landing' },
  { label: 'Features', page: 'features' },
  { label: 'Templates', page: 'templates' },
]

export default function Navbar({ currentPage, navigate }) {

  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNavClick = (page) => {

    // Features scroll
    if (page === 'features') {

      if (currentPage !== 'landing') {
        navigate('landing')

        setTimeout(() => {
          document.getElementById('features')?.scrollIntoView({
            behavior: 'smooth',
          })
        }, 200)

      } else {

        document.getElementById('features')?.scrollIntoView({
          behavior: 'smooth',
        })
      }

      setMobileOpen(false)
      return
    }

    navigate(page)
    setMobileOpen(false)
  }

  return (
    <header
      className="
        fixed top-0 left-0 right-0 z-50 h-14
        bg-[#0a0a0f]/80 backdrop-blur-md
        border-b border-white/[0.06]
      "
    >

      <div className="max-w-7xl mx-auto h-full px-5 flex items-center gap-4">

        {/* Logo */}
        <button
          onClick={() => handleNavClick('landing')}
          className="font-bold text-[20px] text-gradient shrink-0 tracking-tight"
        >
          Abuzzz
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 ml-2">

          {NAV_LINKS.map(({ label, page }) => (

            <button
              key={page}
              onClick={() => handleNavClick(page)}
              className={`
                px-3 py-1.5 rounded-md text-sm transition-all duration-150
                ${
                  currentPage === page
                    ? 'text-white bg-white/8'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }
              `}
            >
              {label}
            </button>

          ))}

        </nav>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-2 ml-auto">

          {/* Login */}
          <button
            onClick={() => alert('Login Coming Soon 😎🔥')}
            className="btn-ghost text-sm py-1.5 px-3"
          >
            Log in
          </button>

          {/* Builder */}
          <button
            onClick={() => handleNavClick('builder')}
            className="btn-primary text-sm py-1.5 px-4"
          >
            Start Building
          </button>

        </div>

        {/* Mobile Hamburger */}
        <button
          className="
            ml-auto md:hidden p-1.5 rounded-md
            text-white/50 hover:text-white hover:bg-white/5
            transition
          "
          onClick={() => setMobileOpen(prev => !prev)}
          aria-label="Toggle menu"
        >

          {mobileOpen ? <XIcon /> : <MenuIcon />}

        </button>

      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (

        <div
          className="
            md:hidden bg-[#14141e]/95 backdrop-blur-md
            border-b border-white/[0.06]
            px-5 py-4 flex flex-col gap-2
          "
        >

          {NAV_LINKS.map(({ label, page }) => (

            <button
              key={page}
              onClick={() => handleNavClick(page)}
              className="
                text-left px-3 py-2 rounded-lg text-sm
                text-white/60 hover:text-white
                hover:bg-white/5 transition
              "
            >
              {label}
            </button>

          ))}

          <div className="border-t border-white/[0.06] pt-3 mt-1 flex flex-col gap-2">

            <button
              className="btn-ghost w-full justify-center"
              onClick={() => {
                alert('Login Coming Soon 😎🔥')
                setMobileOpen(false)
              }}
            >
              Log in
            </button>

            <button
              className="btn-primary w-full justify-center"
              onClick={() => handleNavClick('builder')}
            >
              Start Building
            </button>

          </div>

        </div>

      )}

    </header>
  )
}

/* Menu Icon */
function MenuIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}

/* Close Icon */
function XIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}