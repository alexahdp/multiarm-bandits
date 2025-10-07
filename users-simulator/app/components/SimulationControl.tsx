interface SimulationControlProps {
  isRunning: boolean
  requestCount: number
  onStart: () => void
  onStop: () => void
}

export default function SimulationControl({ isRunning, requestCount, onStart, onStop }: SimulationControlProps) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <button
        onClick={isRunning ? onStop : onStart}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          backgroundColor: isRunning ? '#dc3545' : '#28a745',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        {isRunning ? 'Stop Simulation' : 'Start Simulation'}
      </button>
      <div style={{ marginTop: '10px', fontSize: '14px' }}>
        Requests sent: {requestCount}/100
      </div>
    </div>
  )
}
