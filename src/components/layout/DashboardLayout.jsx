/**
 * DashboardLayout.jsx — Final
 * ────────────────────────────
 * Split-screen shell.
 * Left  → section tab bar + scrollable accordion editor
 * Right → template picker + live preview + download button
 *
 * Props:
 *   editorPanel      — ReactNode
 *   previewPanel     — ReactNode
 *   onDownload       — function
 *   isSaving         — boolean
 *   template         — string
 *   onTemplateChange — function(value)
 */

import SectionTabs from '../ui/SectionTabs.jsx'
import { useState, useCallback } from 'react'

const TEMPLATES = [
  { value: 'minimal',   label: 'Minimal ATS'  },
  { value: 'developer', label: 'Developer'    },
  { value: 'corporate', label: 'Corporate'    },
  { value: 'modern',    label: 'Modern Clean' },
]

const TABS = [
  { id: 'personal',   label: 'Personal',    icon: '👤' },
  { id: 'education',  label: 'Education',   icon: '🎓' },
  { id: 'skills',     label: 'Skills',      icon: '⚡' },
  { id: 'projects',   label: 'Projects',    icon: '🚀' },
  { id: 'internship', label: 'Experience',  icon: '💼' },
  { id: 'certs',      label: 'Certs',       icon: '🏆' },
  { id: 'coding',     label: 'Profiles',    icon: '💻' },
  { id: 'custom',     label: 'Custom',      icon: '📌' },
]

// Section accordion ids must match these for scroll-jump to work.
// Each AccordionItem wrapper in Builder.jsx should have
// an id like `section-personal`, `section-education`, etc.
const SECTION_ID_PREFIX = 'section-'

export default function DashboardLayout({
  editorPanel,
  previewPanel,
  onDownload,
  isSaving         = false,
  template         = 'minimal',
  onTemplateChange,
}) {
  const [activeTab, setActiveTab] = useState('personal')

  const handleTabChange = useCallback((id) => {
    setActiveTab(id)
    // Smooth-scroll the editor panel to that section
    const el = document.getElementById(`${SECTION_ID_PREFIX}${id}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  return (
    <div className="flex h-[calc(100vh-56px)] mt-14 overflow-hidden">

      {/* ════ LEFT — Editor ════════════════════════════════════════════ */}
      <aside className="
        w-[380px] shrink-0 flex flex-col
        bg-surface-900 border-r border-white/[0.07]
        overflow-hidden
      ">

        {/* Panel title bar */}
        <div className="
          flex items-center gap-2.5 px-4 py-2.5
          border-b border-white/[0.07] shrink-0
        ">
          <PencilIcon />
          <span className="text-sm font-medium text-white/70">
            Resume Editor
          </span>
          {/* Autosave indicator */}
          <span className={`
            ml-auto flex items-center gap-1.5 text-[11px] font-medium
            transition-colors duration-300
            ${isSaving ? 'text-amber-400' : 'text-emerald-400'}
          `}>
            <span className={`
              w-1.5 h-1.5 rounded-full shrink-0
              ${isSaving ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'}
            `} />
            {isSaving ? 'Saving…' : 'Saved'}
          </span>
        </div>

        {/* Section quick-jump tabs */}
        <SectionTabs
          tabs={TABS}
          activeTab={activeTab}
          onChange={handleTabChange}
        />

        {/* Scrollable accordion content */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
          {editorPanel}
        </div>
      </aside>

      {/* ════ RIGHT — Preview ══════════════════════════════════════════ */}
      <div className="flex-1 flex flex-col overflow-hidden bg-surface-950/40">

        {/* Preview toolbar */}
        <div className="
          flex items-center gap-3 px-5 py-2.5
          border-b border-white/[0.07]
          bg-surface-900/60 backdrop-blur-sm shrink-0
        ">
          <EyeIcon />
          <span className="text-sm font-medium text-white/50">Live Preview</span>

          <div className="flex items-center gap-2 ml-auto">
            {/* Template selector */}
            <select
              value={template}
              onChange={e => onTemplateChange?.(e.target.value)}
              className="
                bg-surface-900 border border-white/10 rounded-lg
                px-3 py-1.5 text-xs text-white/60 font-sans
                focus:outline-none focus:border-brand-400/50
                transition-colors cursor-pointer
              "
            >
              {TEMPLATES.map(t => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>

            {/* Download */}
            <button
              onClick={onDownload}
              disabled={isSaving}
              className="btn-primary text-xs py-1.5 px-3 gap-1.5"
            >
              <DownloadIcon />
              {isSaving ? 'Exporting…' : 'Download PDF'}
            </button>
          </div>
        </div>

        {/* Preview scroll area */}
        <div className="flex-1 overflow-y-auto p-6 flex justify-center items-start">
          <div className="shadow-2xl shadow-black/50 rounded-sm w-full max-w-[794px]">
            {previewPanel}
          </div>
        </div>
      </div>

    </div>
  )
}

// ── Inline icons ──────────────────────────────────────────────────────────
function PencilIcon() {
  return (
    <svg className="w-3.5 h-3.5 text-brand-400 shrink-0" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
    </svg>
  )
}

function EyeIcon() {
  return (
    <svg className="w-3.5 h-3.5 text-white/25 shrink-0" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  )
}