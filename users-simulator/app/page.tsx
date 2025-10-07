'use client'

import { useState, useEffect, useRef } from 'react'

interface Recommendation {
  item_id: string
  item_name: string
  timestamp: string
}

export default function Home() {
  const [preferences, setPreferences] = useState({
    'Product A': 20,
    'Product B': 20,
    'Product C': 20,
    'Product D': 20,
    'Product E': 20
  })
  const [frequency, setFrequency] = useState(1000)
  const [isRunning, setIsRunning] = useState(false)
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const sendRequest = async () => {
    try {
      const response = await fetch('http://localhost:3001/recommend', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: 'user_1',
          context: {}
        })
      })
      
      if (response.ok) {
        const recommendation = await response.json()
        setRecommendations(prev => [recommendation, ...prev.slice(0, 9)])
      }
    } catch (error) {
      console.error('Request failed:', error)
    }
  }

  const startSimulation = () => {
    setIsRunning(true)
    intervalRef.current = setInterval(sendRequest, frequency)
  }

  const stopSimulation = () => {
    setIsRunning(false)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  const handlePreferenceChange = (item: string, value: number) => {
    setPreferences(prev => ({
      ...prev,
      [item]: value
    }))
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Users Simulator</h1>
      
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
              onChange={(e) => handlePreferenceChange(item, parseInt(e.target.value))}
              style={{ width: '100%' }}
            />
          </div>
        ))}
      </div>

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
          onChange={(e) => setFrequency(parseInt(e.target.value))}
          style={{ width: '100%' }}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button
          onClick={isRunning ? stopSimulation : startSimulation}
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
      </div>

      <div>
        <h2>Recent Recommendations</h2>
        <div style={{ border: '1px solid #ccc', borderRadius: '4px', padding: '10px', minHeight: '200px' }}>
          {recommendations.length === 0 ? (
            <p>No recommendations yet. Start the simulation to see results.</p>
          ) : (
            recommendations.map((rec, index) => (
              <div key={index} style={{ 
                padding: '8px', 
                borderBottom: index < recommendations.length - 1 ? '1px solid #eee' : 'none',
                fontSize: '14px'
              }}>
                <strong>{rec.item_name}</strong> (ID: {rec.item_id}) - {new Date(rec.timestamp).toLocaleTimeString()}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
