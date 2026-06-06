import ItemCard  from '../ui/ItemCard.jsx'
import FormField from '../ui/FormField.jsx'
import FormGrid  from '../ui/FormGrid.jsx'
import AddButton from '../ui/AddButton.jsx'

const PLATFORMS = [
  'LeetCode', 'HackerRank', 'CodeChef', 'Codeforces',
  'GeeksForGeeks', 'GitHub', 'Kaggle', 'TopCoder',
]

/**
 * CodingProfilesSection
 * ─────────────────────
 * Props:
 *   items    — array
 *   onAdd    — function()
 *   onUpdate — function(id, field, value)
 *   onRemove — function(id)
 */
export default function CodingProfilesSection({ items, onAdd, onUpdate, onRemove }) {
  return (
    <div>
      {items.map((profile, index) => (
        <ItemCard
          key={profile.id}
          title={profile.platform || `Profile ${index + 1}`}
          onRemove={() => onRemove(profile.id)}
          defaultOpen={index === 0}
        >
          <FormGrid>
            {/* Platform selector */}
            <div className="mb-2.5">
              <label className="label-base">Platform</label>
              <select
                className="input-base text-sm"
                value={profile.platform}
                onChange={e => onUpdate(profile.id, 'platform', e.target.value)}
              >
                <option value="">Select platform</option>
                {PLATFORMS.map(p => (
                  <option key={p} value={p}>{p}</option>
                ))}
                <option value="Other">Other</option>
              </select>
            </div>

            <FormField
              label="Profile URL"
              value={profile.url}
              onChange={val => onUpdate(profile.id, 'url', val)}
              placeholder="https://leetcode.com/username"
              type="url"
            />
          </FormGrid>
        </ItemCard>
      ))}

      <AddButton label="Add Coding Profile" onClick={onAdd} />
    </div>
  )
}