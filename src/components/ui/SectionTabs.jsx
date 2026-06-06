/**
 * SectionTabs.jsx
 * ───────────────
 * Horizontal quick-jump tab bar rendered above the
 * accordion list in the editor left panel.
 *
 * Clicking a tab smoothly scrolls to that accordion section.
 *
 * Props:
 *   tabs       — array of { id, label, icon }
 *   activeTab  — string  currently active tab id
 *   onChange   — function(id)
 */

export default function SectionTabs({ tabs, activeTab, onChange }) {
  return (
    <div className="
      flex gap-0.5 px-3 py-2
      border-b border-white/[0.06]
      overflow-x-auto
      scrollbar-none
      bg-surface-900/50
    ">
      {tabs.map(tab => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          title={tab.label}
          className={`
            flex items-center gap-1.5 px-2.5 py-1.5 rounded-md
            text-[11px] font-medium whitespace-nowrap
            transition-all duration-150 shrink-0
            ${activeTab === tab.id
              ? 'bg-brand-400/15 text-brand-300 border border-brand-400/20'
              : 'text-white/30 hover:text-white/60 hover:bg-white/[0.04] border border-transparent'
            }
          `}
        >
          <span className="text-sm leading-none">{tab.icon}</span>
          <span className="hidden sm:inline">{tab.label}</span>
        </button>
      ))}
    </div>
  )
}