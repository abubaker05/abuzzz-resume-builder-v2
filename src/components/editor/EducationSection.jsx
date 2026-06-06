import ItemCard  from '../ui/ItemCard.jsx'
import FormField from '../ui/FormField.jsx'
import FormGrid  from '../ui/FormGrid.jsx'
import AddButton from '../ui/AddButton.jsx'

/**
 * EducationSection
 * ─────────────────
 * Props:
 *   items    — array
 *   onAdd    — function()
 *   onUpdate — function(id, field, value)
 *   onRemove — function(id)
 */
export default function EducationSection({ items, onAdd, onUpdate, onRemove }) {
  return (
    <div>
      {items.map((edu, index) => (
        <ItemCard
          key={edu.id}
          title={edu.inst || `Education ${index + 1}`}
          onRemove={() => onRemove(edu.id)}
          defaultOpen={index === 0}
        >
          <FormField
            label="Institution Name"
            value={edu.inst}
            onChange={val => onUpdate(edu.id, 'inst', val)}
            placeholder="Example University"
          />

          <FormGrid>
            <FormField
              label="Degree"
              value={edu.degree}
              onChange={val => onUpdate(edu.id, 'degree', val)}
              placeholder="B.Tech / B.Sc / Diploma"
            />
            <FormField
              label="Specialization"
              value={edu.spec}
              onChange={val => onUpdate(edu.id, 'spec', val)}
              placeholder="Computer Science"
            />
          </FormGrid>

          <FormGrid>
            <FormField
              label="Score / CGPA"
              value={edu.score}
              onChange={val => onUpdate(edu.id, 'score', val)}
              placeholder="8.7 CGPA / 92%"
            />
            <FormField
              label="Board / University"
              value={edu.board}
              onChange={val => onUpdate(edu.id, 'board', val)}
              placeholder="State University"
            />
          </FormGrid>

          <FormGrid>
            <FormField
              label="Start Date"
              value={edu.start}
              onChange={val => onUpdate(edu.id, 'start', val)}
              placeholder="Aug 2021"
            />
            <FormField
              label="End Date"
              value={edu.end}
              onChange={val => onUpdate(edu.id, 'end', val)}
              placeholder="May 2025 / Present"
            />
          </FormGrid>
        </ItemCard>
      ))}

      <AddButton label="Add Education" onClick={onAdd} />
    </div>
  )
}