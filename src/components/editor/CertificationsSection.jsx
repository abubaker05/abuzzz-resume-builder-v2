import ItemCard  from '../ui/ItemCard.jsx'
import FormField from '../ui/FormField.jsx'
import FormGrid  from '../ui/FormGrid.jsx'
import AddButton from '../ui/AddButton.jsx'

/**
 * CertificationsSection
 * ─────────────────────
 * Props:
 *   items    — array
 *   onAdd    — function()
 *   onUpdate — function(id, field, value)
 *   onRemove — function(id)
 */
export default function CertificationsSection({ items, onAdd, onUpdate, onRemove }) {
  return (
    <div>
      {items.map((cert, index) => (
        <ItemCard
          key={cert.id}
          title={cert.name || `Certification ${index + 1}`}
          onRemove={() => onRemove(cert.id)}
          defaultOpen={index === 0}
        >
          <FormField
            label="Certification Name"
            value={cert.name}
            onChange={val => onUpdate(cert.id, 'name', val)}
            placeholder="AWS Certified Solutions Architect"
          />

          <FormGrid>
            <FormField
              label="Issuing Organization"
              value={cert.issuer}
              onChange={val => onUpdate(cert.id, 'issuer', val)}
              placeholder="Amazon / NPTEL / Coursera"
            />
            <FormField
              label="Credential Link (clickable)"
              value={cert.link}
              onChange={val => onUpdate(cert.id, 'link', val)}
              placeholder="https://credential.net/..."
              type="url"
            />
          </FormGrid>

          <FormGrid>
            <FormField
              label="Start Date"
              value={cert.start}
              onChange={val => onUpdate(cert.id, 'start', val)}
              placeholder="Jan 2024"
            />
            <FormField
              label="End Date"
              value={cert.end}
              onChange={val => onUpdate(cert.id, 'end', val)}
              placeholder="Apr 2024"
            />
          </FormGrid>
        </ItemCard>
      ))}

      <AddButton label="Add Certification" onClick={onAdd} />
    </div>
  )
}