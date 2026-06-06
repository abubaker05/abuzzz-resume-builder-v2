import FormField from '../ui/FormField.jsx'
import FormGrid  from '../ui/FormGrid.jsx'

/**
 * PersonalSection
 * ───────────────
 * Props:
 *   data     — object  (personal fields from resumeData)
 *   onUpdate — function(field, value)
 */
export default function PersonalSection({ data, onUpdate }) {
  const field = (key, label, placeholder, type = 'text') => (
    <FormField
      label={label}
      value={data[key] ?? ''}
      onChange={val => onUpdate(key, val)}
      placeholder={placeholder}
      type={type}
    />
  )

  return (
    <div>
      {field('name',      'Full Name',  'John Doe')}

      <FormGrid>
        {field('phone',   'Phone',      '+1 (555) 000-1234', 'tel')}
        {field('email',   'Email',      'john@example.com',  'email')}
      </FormGrid>

      <FormGrid>
        {field('github',  'GitHub URL', 'https://github.com/username', 'url')}
        {field('linkedin','LinkedIn URL','https://linkedin.com/in/username', 'url')}
      </FormGrid>

      {field('portfolio','Portfolio / Website', 'https://yoursite.com', 'url')}
      {field('address',  'Address (optional)',  'City, Country')}
    </div>
  )
}