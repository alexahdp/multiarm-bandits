interface FrequencyControlProps {
  frequency: number
  onFrequencyChange: (value: number) => void
}

export default function FrequencyControl({ frequency, onFrequencyChange }: FrequencyControlProps) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <h2>Request Frequency</h2>
      <label style={{ display: 'block', marginBottom: '5px' }}>
        Interval: {frequency}ms
      </label>
      <input
        type="range"
        min="100"
        max="5000"
        step="100"
        value={frequency}
        onChange={(e) => onFrequencyChange(parseInt(e.target.value))}
        style={{ width: '100%' }}
      />
    </div>
  )
}
