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

const REQUESTS_COUNT = 50;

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

  const selectItemByPreference = (availableItems: Recommendation[]) => {
    const totalPreference = Object.values(preferences).reduce((sum, pref) => sum + pref, 0)
    const random = Math.random() * totalPreference
    
    let cumulative = 0
    for (const item of availableItems) {
      const itemPreference = preferences[item.item_name] || 0
      cumulative += itemPreference
      if (random <= cumulative) {
        return item
      }
    }
    
    return availableItems[0] // fallback
  }

  const simulateUserInteraction = async () => {
    try {
      // Step 1: Get recommendations
      const recommendationsResponse = await fetch('http://localhost:3001/recommendations')
      
      if (recommendationsResponse.ok) {
        const data = await recommendationsResponse.json()
        const availableItems = data.recommendations
        
        // Step 2: User selects item based on preferences
        const selectedItem = selectItemByPreference(availableItems)
        
        // Step 3: Send feedback about clicked item
        await fetch('http://localhost:3001/feedback', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            user_id: 'user_1',
            item_id: selectedItem.item_id,
            item_name: selectedItem.item_name
          })
        })
        
        // Update UI
        const clickedItem = {
          ...selectedItem,
          timestamp: new Date().toISOString()
        }
        
        setRecommendations(prev => [clickedItem, ...prev.slice(0, 9)])
        
        setItemCounts(prev => ({
          ...prev,
          [selectedItem.item_name]: (prev[selectedItem.item_name] || 0) + 1
        }))
        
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
