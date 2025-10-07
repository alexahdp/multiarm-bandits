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
  timestamp?: string
}

const REQUESTS_COUNT = 100;

export default function Home() {
  const [preferences, setPreferences] = useState({
    'Product A': 20,
    'Product B': 20,
    'Product C': 20,
    'Product D': 20,
    'Product E': 20
  })
  const [frequency, setFrequency] = useState(100)
  const [isRunning, setIsRunning] = useState(false)
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [requestCount, setRequestCount] = useState(0)
  const [itemCounts, setItemCounts] = useState<Record<string, number>>({})
  const [leader, setLeader] = useState<string>('')
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const simulateUserClick = (item: Recommendation) => {
    const itemPreference = preferences[item.item_name] || 0
    const totalPreference = Object.values(preferences).reduce((sum, pref) => sum + pref, 0)
    const clickProbability = itemPreference / totalPreference
    
    return Math.random() < clickProbability ? 1 : 0
  }

  const simulateUserInteraction = async () => {
    try {
      // Step 1: Get single recommendation
      const recommendationResponse = await fetch('http://localhost:3001/recommendations')
      
      if (recommendationResponse.ok) {
        const recommendedItem = await recommendationResponse.json()
        
        // Step 2: Simulate user decision (click or not click)
        const reward = simulateUserClick(recommendedItem)
        
        // Step 3: Send feedback with reward (0 or 1)
        await fetch('http://localhost:3001/feedback', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            item_id: recommendedItem.item_id,
            reward: reward
          })
        })
        
        // Update UI only if user clicked (reward = 1)
        if (reward === 1) {
          const clickedItem = {
            ...recommendedItem,
            timestamp: new Date().toISOString()
          }
          
          setRecommendations(prev => [clickedItem, ...prev.slice(0, 9)])
          
          setItemCounts(prev => ({
            ...prev,
            [recommendedItem.item_name]: (prev[recommendedItem.item_name] || 0) + 1
          }))
        }
        
        setRequestCount(prev => {
          const newCount = prev + 1
          if (newCount >= REQUESTS_COUNT) {
            stopSimulation()
          }
          return newCount
        })
      }
    } catch (error) {
      console.error('Simulation failed:', error)
    }
  }

  const startSimulation = () => {
    setIsRunning(true)
    setRequestCount(0)
    setItemCounts({})
    setLeader('')
    intervalRef.current = setInterval(simulateUserInteraction, frequency)
  }

  const stopSimulation = () => {
    setIsRunning(false)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    
    if (requestCount >= REQUESTS_COUNT) {
      let leaderItem = null;
      let maxCount = -1;
      for (const item of Object.keys(itemCounts)) {
        if (itemCounts[item] > maxCount) {
          maxCount = itemCounts[item]
          leaderItem = item;
        }
      }

      console.log('Leader item:', leaderItem)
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
