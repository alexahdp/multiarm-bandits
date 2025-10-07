interface PreferencesControlProps {
  preferences: Record<string, number>
  onPreferenceChange: (item: string, value: number) => void
}

export default function PreferencesControl({ preferences, onPreferenceChange }: PreferencesControlProps) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <h2>User Preferences</h2>
      {Object.entries(preferences).map(([item, value]) => (
        <div key={item} style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            {item}: {value}%
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={value}
            onChange={(e) => onPreferenceChange(item, parseInt(e.target.value))}
            style={{ width: '100%' }}
          />
        </div>
      ))}
    </div>
  )
}
