import ItemCard  from '../ui/ItemCard.jsx'
import FormField from '../ui/FormField.jsx'
import FormGrid  from '../ui/FormGrid.jsx'
import AddButton from '../ui/AddButton.jsx'

/**
 * InternshipSection
 * ─────────────────
 * Props:
 *   items    — array
 *   onAdd    — function()
 *   onUpdate — function(id, field, value)
 *   onRemove — function(id)
 */
export default function InternshipSection({ items, onAdd, onUpdate, onRemove }) {
  return (
    <div>
      {items.map((exp, index) => (
        <ItemCard
          key={exp.id}
          title={
            exp.role
              ? `${exp.role}${exp.company ? ` — ${exp.company}` : ''}`
              : `Experience ${index + 1}`
          }
          onRemove={() => onRemove(exp.id)}
          defaultOpen={index === 0}
        >
          <FormGrid>
            <FormField
              label="Role / Title"
              value={exp.role}
              onChange={val => onUpdate(exp.id, 'role', val)}
              placeholder="Frontend Developer Intern"
            />
            <FormField
              label="Company Name"
              value={exp.company}
              onChange={val => onUpdate(exp.id, 'company', val)}
              placeholder="TechStart Inc."
            />
          </FormGrid>

          <FormField
            label="Description"
            value={exp.desc}
            onChange={val => onUpdate(exp.id, 'desc', val)}
            placeholder="Describe your responsibilities, achievements, and impact..."
            type="textarea"
            rows={3}
          />

          <FormField
            label="Company Link (optional)"
            value={exp.link}
            onChange={val => onUpdate(exp.id, 'link', val)}
            placeholder="https://company.com"
            type="url"
          />

          <FormGrid>
            <FormField
              label="Start Date"
              value={exp.start}
              onChange={val => onUpdate(exp.id, 'start', val)}
              placeholder="Jun 2024"
            />
            <FormField
              label="End Date"
              value={exp.end}
              onChange={val => onUpdate(exp.id, 'end', val)}
              placeholder="Nov 2024 / Present"
            />
          </FormGrid>
        </ItemCard>
      ))}

      <AddButton label="Add Experience" onClick={onAdd} />
    </div>
  )
}