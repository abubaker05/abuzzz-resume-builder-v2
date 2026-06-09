// import { useState } from 'react'
// import Navbar from './components/layout/Navbar.jsx'
// import Landing   from './pages/Landing.jsx'
// import Builder   from './pages/Builder.jsx'
// import Templates from './pages/Templates.jsx'

// // Pages — will be filled in Module 2
// // For now we use placeholder stubs so the app compiles cleanly
// const Landing  = () => (
//   <div className="flex items-center justify-center min-h-[calc(100vh-56px)]">
//     <p className="text-white/40 text-sm">Landing page — Module 2</p>
//   </div>
// )
// const Builder  = () => (
//   <div className="flex items-center justify-center min-h-[calc(100vh-56px)]">
//     <p className="text-white/40 text-sm">Builder page — Module 2</p>
//   </div>
// )
// const Templates = () => (
//   <div className="flex items-center justify-center min-h-[calc(100vh-56px)]">
//     <p className="text-white/40 text-sm">Templates page — Module 2</p>
//   </div>
// )

// // Route map — no external router dependency for now;
// // swapped for react-router-dom in Module 4 if needed
// const PAGES = {
//   landing:   Landing,
//   builder:   Builder,
//   templates: Templates,
// }

// export default function App() {
//   const [currentPage, setCurrentPage] = useState('landing')

//   const navigate = (page) => {
//     setCurrentPage(page)
//     window.scrollTo({ top: 0, behavior: 'smooth' })
//   }

//   const PageComponent = PAGES[currentPage] ?? Landing

//   return (
//     <div className="min-h-screen bg-surface-950 font-sans antialiased">
//       <Navbar currentPage={currentPage} navigate={navigate} />
//       <main>
//         <PageComponent navigate={navigate} />
//       </main>
//     </div>
//   )
// }

// Working Code(ChatGpt)
// import { useState } from 'react'

// import Navbar from './components/layout/Navbar.jsx'
// import Landing from './pages/Landing.jsx'
// import Builder from './pages/Builder.jsx'
// import Templates from './pages/Templates.jsx'

// const PAGES = {
//   landing: Landing,
//   builder: Builder,
//   templates: Templates,
// }

// export default function App() {

//   const [currentPage, setCurrentPage] = useState('landing')

//   const navigate = (page) => {
//     setCurrentPage(page)

//     window.scrollTo({
//       top: 0,
//       behavior: 'smooth',
//     })
//   }

//   const PageComponent = PAGES[currentPage] || Landing

//   return (
//     <div className="min-h-screen bg-black text-white">

//       <Navbar
//         currentPage={currentPage}
//         navigate={navigate}
//       />

//       <main>
//         <PageComponent navigate={navigate} />
//       </main>

//     </div>
//   )
// }


/**
 * App.jsx  — Final
 * ────────────────
 * Root component. Wires together:
 *   • ToastProvider   (global notification context)
 *   • Navbar          (fixed top bar)
 *   • Page router     (lightweight, no external dependency)
 *   • All pages       (Landing, Builder, Templates)
 */

// import { useState } from 'react'

// import { ToastProvider }  from './components/ui/Toast.jsx'
// import Navbar             from './components/layout/Navbar.jsx'
// import Landing            from './pages/Landing.jsx'
// import Builder            from './pages/Builder.jsx'
// import Templates          from './pages/Templates.jsx'

// // ── Page registry ──────────────────────────────────────────────────────────
// const PAGES = {
//   landing:   Landing,
//   builder:   Builder,
//   templates: Templates,
// }

// export default function App() {
//   const [currentPage, setCurrentPage] = useState('landing')

//   const navigate = (page) => {
//     if (!PAGES[page]) return
//     setCurrentPage(page)
//     window.scrollTo({ top: 0, behavior: 'smooth' })
//   }

//   const PageComponent = PAGES[currentPage] ?? Landing

//   return (
//     <ToastProvider>
//       <div className="min-h-screen bg-surface-950 font-sans antialiased">
//         <Navbar currentPage={currentPage} navigate={navigate} />
//         <main>
//           <PageComponent navigate={navigate} />
//         </main>
//       </div>
//     </ToastProvider>
//   )
// }


import { useState } from 'react'

import { ToastProvider } from './components/ui/Toast.jsx'

import Navbar from './components/layout/Navbar.jsx'

import Landing from './pages/Landing.jsx'
import Builder from './pages/Builder.jsx'
import Templates from './pages/Templates.jsx'
import Auth from './pages/Auth.jsx'

// ── Page registry ──────────────────────────────────────────────────────────
const PAGES = {
  landing: Landing,
  builder: Builder,
  templates: Templates,
  auth: Auth,
}

export default function App() {

  // START WEBSITE WITH LOGIN PAGE
  const [currentPage, setCurrentPage] = useState('auth')

  const navigate = (page) => {

    if (!PAGES[page]) return

    setCurrentPage(page)

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  const PageComponent = PAGES[currentPage] ?? Auth

  return (

    <ToastProvider>

      <div className="min-h-screen bg-[#0a0a0f] font-sans antialiased">

        {/* NAVBAR */}
        <Navbar
          currentPage={currentPage}
          navigate={navigate}
        />

        {/* PAGE CONTENT */}
        <main>
          <PageComponent navigate={navigate} />
        </main>

      </div>

    </ToastProvider>
  )
}
