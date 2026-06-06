/**
 * CustomSectionsPanel.jsx
 * ────────────────────────
 * Lets users create fully custom resume sections:
 * Achievements, Publications, Hackathons, Volunteering, etc.
 *
 * Props:
 *   sections               — array from resumeData.customSections
 *   onAddSection           — function(title?)
 *   onRemoveSection        — function(sectionId)
 *   onUpdateSectionTitle   — function(sectionId, title)
 *   onAddEntry             — function(sectionId)
 *   onUpdateEntry          — function(sectionId, entryId, field, value)
 *   onRemoveEntry          — function(sectionId, entryId)
 */

import { useState }  from 'react'
import AccordionItem from '../editor/AccordionItem.jsx'
import FormField     from '../ui/FormField.jsx'
import FormGrid      from '../ui/FormGrid.jsx'
import ItemCard      from '../ui/ItemCard.jsx'
import AddButton     from '../ui/AddButton.jsx'

const SECTION_PRESETS = [
  'Achievements',
  'Publications',
  'Research Papers',
  'Hackathons',
  'Volunteering',
  'Workshops & Conferences',
  'Extra-Curricular Activities',
  'Awards & Honours',
]

export default function CustomSectionsPanel({
  sections             = [],
  onAddSection,
  onRemoveSection,
  onUpdateSectionTitle,
  onAddEntry,
  onUpdateEntry,
  onRemoveEntry,
}) {
  const [showPresets, setShowPresets] = useState(false)

  const handleAddPreset = (name) => {
    onAddSection(name)
    setShowPresets(false)
  }

  return (
    <div>

      {/* ── Existing custom sections ── */}
      {sections.map(section => (
        <AccordionItem
          key={section.id}
          icon="📌"
          title={section.title || 'Custom Section'}
          badge={section.entries.length || undefined}
          defaultOpen
        >
          {/* Section title editor */}
          <div className="flex items-center gap-2 mb-3">
            <input
              className="input-base flex-1 text-xs"
              value={section.title}
              onChange={e => onUpdateSectionTitle(section.id, e.target.value)}
              placeholder="Section title (e.g. Achievements)"
            />
            <button
              type="button"
              onClick={() => onRemoveSection(section.id)}
              className="btn-danger-ghost shrink-0 px-2 py-1.5 text-xs"
              title="Remove this section"
            >
              Remove
            </button>
          </div>

          {/* Entries */}
          {section.entries.map((entry, index) => (
            <ItemCard
              key={entry.id}
              title={entry.title || `Entry ${index + 1}`}
              onRemove={() => onRemoveEntry(section.id, entry.id)}
              defaultOpen={index === 0}
            >
              <FormField
                label="Title"
                value={entry.title}
                onChange={val => onUpdateEntry(section.id, entry.id, 'title', val)}
                placeholder="e.g. 1st Place — National Hackathon 2024"
              />

              <FormField
                label="Description"
                value={entry.desc}
                onChange={val => onUpdateEntry(section.id, entry.id, 'desc', val)}
                placeholder="Brief description..."
                type="textarea"
                rows={2}
              />

              <FormGrid>
                <FormField
                  label="Link (optional)"
                  value={entry.link}
                  onChange={val => onUpdateEntry(section.id, entry.id, 'link', val)}
                  placeholder="https://..."
                  type="url"
                />
                <FormField
                  label="Date"
                  value={entry.date}
                  onChange={val => onUpdateEntry(section.id, entry.id, 'date', val)}
                  placeholder="Mar 2025"
                />
              </FormGrid>
            </ItemCard>
          ))}

          <AddButton
            label={`Add entry to "${section.title || 'section'}"`}
            onClick={() => onAddEntry(section.id)}
          />
        </AccordionItem>
      ))}

      {/* ── Add section controls ── */}
      <div className="mt-2 space-y-1.5">

        {/* Preset picker toggle */}
        <button
          type="button"
          onClick={() => setShowPresets(p => !p)}
          className="
            w-full py-2 px-3 rounded-lg border border-dashed border-white/[0.12]
            text-xs text-white/35 hover:text-brand-300 hover:border-brand-400/40
            hover:bg-brand-400/[0.04] transition-all duration-200
            flex items-center justify-center gap-1.5
          "
        >
          <span className="text-base leading-none">+</span>
          Add Custom Section
          <ChevronSmall flipped={showPresets} />
        </button>

        {/* Preset list */}
        {showPresets && (
          <div className="card-inner animate-fade-in space-y-1">
            <p className="text-[10px] text-white/25 uppercase tracking-widest mb-2 font-medium">
              Quick presets
            </p>
            {SECTION_PRESETS.map(name => (
              <button
                key={name}
                type="button"
                onClick={() => handleAddPreset(name)}
                className="
                  w-full text-left px-2.5 py-1.5 rounded-md
                  text-xs text-white/55 hover:text-white hover:bg-white/5
                  transition-colors
                "
              >
                {name}
              </button>
            ))}
            <div className="border-t border-white/[0.06] pt-2 mt-1">
              <button
                type="button"
                onClick={() => handleAddPreset('Custom Section')}
                className="
                  w-full text-left px-2.5 py-1.5 rounded-md
                  text-xs text-brand-300/70 hover:text-brand-300 hover:bg-brand-400/5
                  transition-colors
                "
              >
                + Blank custom section
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function ChevronSmall({ flipped }) {
  return (
    <svg
      className={`w-3 h-3 transition-transform duration-200 ${flipped ? 'rotate-180' : ''}`}
      viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}