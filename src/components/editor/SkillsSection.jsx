import { useRef }  from 'react'
import FormField   from '../ui/FormField.jsx'
import AddButton   from '../ui/AddButton.jsx'

/**
 * SkillsSection
 * ─────────────
 * Category-based skill editor.
 * Each category has a name + a list of skill tags.
 *
 * Props:
 *   skills            — array  [{id, cat, items:[]}]
 *   onAddCategory     — function()
 *   onUpdateCategory  — function(id, catName)
 *   onRemoveCategory  — function(id)
 *   onAddSkill        — function(categoryId, skillText)
 *   onRemoveSkill     — function(categoryId, skillIndex)
 */
export default function SkillsSection({
  skills,
  onAddCategory,
  onUpdateCategory,
  onRemoveCategory,
  onAddSkill,
  onRemoveSkill,
}) {
  return (
    <div>
      {skills.map(cat => (
        <SkillCategory
          key={cat.id}
          category={cat}
          onUpdateCategory={onUpdateCategory}
          onRemoveCategory={onRemoveCategory}
          onAddSkill={onAddSkill}
          onRemoveSkill={onRemoveSkill}
        />
      ))}

      <AddButton label="Add Skill Category" onClick={onAddCategory} />
    </div>
  )
}

// ── Single category card ───────────────────────────────────────────────────
function SkillCategory({
  category,
  onUpdateCategory,
  onRemoveCategory,
  onAddSkill,
  onRemoveSkill,
}) {
  const inputRef = useRef(null)

  const handleAddSkill = () => {
    const val = inputRef.current?.value?.trim()
    if (!val) return
    onAddSkill(category.id, val)
    inputRef.current.value = ''
    inputRef.current.focus()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAddSkill()
    }
  }

  return (
    <div className="card-inner mb-2 last:mb-0 group/cat">

      {/* Category header */}
      <div className="flex items-center gap-2 mb-2.5">
        <input
          className="input-base flex-1 text-xs py-1.5"
          value={category.cat}
          onChange={e => onUpdateCategory(category.id, e.target.value)}
          placeholder="Category name"
        />
        <button
          type="button"
          onClick={() => onRemoveCategory(category.id)}
          className="btn-danger-ghost opacity-0 group-hover/cat:opacity-100 transition-opacity shrink-0"
          title="Remove category"
        >
          ✕
        </button>
      </div>

      {/* Skill tags */}
      {category.items.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-2.5">
          {category.items.map((skill, i) => (
            <span
              key={i}
              className="
                inline-flex items-center gap-1 px-2 py-0.5
                bg-surface-950 border border-white/[0.08]
                rounded-full text-[11px] text-white/60
                group/tag hover:border-red-400/30 hover:text-red-400/70
                transition-colors duration-150 cursor-default
              "
            >
              {skill}
              <button
                type="button"
                onClick={() => onRemoveSkill(category.id, i)}
                className="text-white/20 hover:text-red-400 transition-colors leading-none ml-0.5"
                title={`Remove ${skill}`}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Add skill input */}
      <div className="flex gap-1.5">
        <input
          ref={inputRef}
          className="input-base flex-1 text-xs py-1.5"
          placeholder="Type skill and press Enter or Add"
          onKeyDown={handleKeyDown}
        />
        <button
          type="button"
          onClick={handleAddSkill}
          className="
            shrink-0 px-3 py-1.5 text-xs font-medium
            bg-brand-400/15 text-brand-300 border border-brand-400/20
            rounded-lg hover:bg-brand-400/25 transition-colors
          "
        >
          Add
        </button>
      </div>
    </div>
  )
}