import ItemCard  from '../ui/ItemCard.jsx'
import FormField from '../ui/FormField.jsx'
import FormGrid  from '../ui/FormGrid.jsx'
import AddButton from '../ui/AddButton.jsx'

/**
 * ProjectsSection
 * ───────────────
 * Props:
 *   items    — array
 *   onAdd    — function()
 *   onUpdate — function(id, field, value)
 *   onRemove — function(id)
 */
export default function ProjectsSection({ items, onAdd, onUpdate, onRemove }) {
  return (
    <div>
      {items.map((proj, index) => (
        <ItemCard
          key={proj.id}
          title={proj.title || `Project ${index + 1}`}
          onRemove={() => onRemove(proj.id)}
          defaultOpen={index === 0}
        >
          <FormField
            label="Project Title"
            value={proj.title}
            onChange={val => onUpdate(proj.id, 'title', val)}
            placeholder="My Awesome Project"
          />

          <FormField
            label="Description"
            value={proj.desc}
            onChange={val => onUpdate(proj.id, 'desc', val)}
            placeholder="Briefly describe what you built and its impact..."
            type="textarea"
            rows={3}
          />

          <FormField
            label="Technologies Used"
            value={proj.tech}
            onChange={val => onUpdate(proj.id, 'tech', val)}
            placeholder="React, Node.js, MongoDB, AWS"
          />

          <FormGrid>
            <FormField
              label="Project Link (clickable in PDF)"
              value={proj.link}
              onChange={val => onUpdate(proj.id, 'link', val)}
              placeholder="https://github.com/..."
              type="url"
            />
            <FormField
              label="Date"
              value={proj.date}
              onChange={val => onUpdate(proj.id, 'date', val)}
              placeholder="Jan 2025"
            />
          </FormGrid>
        </ItemCard>
      ))}

      <AddButton label="Add Project" onClick={onAdd} />
    </div>
  )
}