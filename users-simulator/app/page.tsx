'use client'

import { useState, useEffect, useRef } from 'react'
import PreferencesControl from './components/PreferencesControl'
import FrequencyControl from './components/FrequencyControl'
import SimulationControl from './components/SimulationControl'
import ItemCounts from './components/ItemCounts'
import RecommendationsList from './components/RecommendationsList'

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
  const [requestCount, setRequestCount] = useState(0)
  const [itemCounts, setItemCounts] = useState<Record<string, number>>({})
  const [leader, setLeader] = useState<string>('')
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
        
        setItemCounts(prev => ({
          ...prev,
          [recommendation.item_name]: (prev[recommendation.item_name] || 0) + 1
        }))
        
        setRequestCount(prev => {
          const newCount = prev + 1
          if (newCount >= 50) {
            stopSimulation()
          }
          return newCount
        })
      }
    } catch (error) {
      console.error('Request failed:', error)
    }
  }

  const startSimulation = () => {
    setIsRunning(true)
    setRequestCount(0)
    setItemCounts({})
    setLeader('')
    intervalRef.current = setInterval(sendRequest, frequency)
  }

  const stopSimulation = () => {
    setIsRunning(false)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    
    if (requestCount >= 50) {
      const maxCount = Math.max(...Object.values(itemCounts))
      const leaderItem = Object.keys(itemCounts).find(item => itemCounts[item] === maxCount)
      setLeader(leaderItem || '')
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
      
      <PreferencesControl 
        preferences={preferences}
        onPreferenceChange={handlePreferenceChange}
      />

      <FrequencyControl 
        frequency={frequency}
        onFrequencyChange={setFrequency}
      />

      <SimulationControl 
        isRunning={isRunning}
        requestCount={requestCount}
        onStart={startSimulation}
        onStop={stopSimulation}
      />

      <ItemCounts 
        itemCounts={itemCounts}
        leader={leader}
      />

      {/* <RecommendationsList 
        recommendations={recommendations}
      /> */}
    </div>
  )
}
