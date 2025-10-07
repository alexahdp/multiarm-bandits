import Fastify from 'fastify';

const fastify = Fastify({ logger: true })

await fastify.register(import('@fastify/cors'), {
  origin: true
})

const items = [
  { id: '1', name: 'Product A' },
  { id: '2', name: 'Product B' },
  { id: '3', name: 'Product C' },
  { id: '4', name: 'Product D' },
  { id: '5', name: 'Product E' }
]


let totalRequests = 0
let itemStats = {
  '1': { totalRecommendations: 0, totalRewards: 0, averageReward: 0 },
  '2': { totalRecommendations: 0, totalRewards: 0, averageReward: 0 },
  '3': { totalRecommendations: 0, totalRewards: 0, averageReward: 0 },
  '4': { totalRecommendations: 0, totalRewards: 0, averageReward: 0 },
  '5': { totalRecommendations: 0, totalRewards: 0, averageReward: 0 }
}

function predict(items, epsilon = 0.1) {
  if (Math.random() < epsilon) {
    return items[Math.floor(Math.random() * items.length)]
  } else {
    return items.reduce((best, item) => 
      item.averageReward > best.averageReward ? item : best
    )
  }
}

fastify.get('/recommendations', async (request, reply) => {
  const itemsWithStats = items.map(item => ({
    ...item,
    ...itemStats[item.id]
  }))
  
  const selectedItem = predict(itemsWithStats, totalRequests)
  
  itemStats[selectedItem.id].totalRecommendations++
  totalRequests++
  
  return {
    item_id: selectedItem.id,
    item_name: selectedItem.name,
    timestamp: new Date().toISOString(),
    algorithm: 'ucb'
  }
})

fastify.post('/feedback', async (request, reply) => {
  const { item_id, reward } = request.body
  
  if (reward > 0) {
    itemStats[item_id].totalRewards++
  }
  
  const stats = itemStats[item_id]
  stats.averageReward = stats.totalRewards / stats.totalRecommendations
  
  return { status: 'ok' }
})

fastify.get('/health', async (request, reply) => {
  return { status: 'ok' }
})

const start = async () => {
  try {
    await fastify.listen({ port: 3001, host: '0.0.0.0' })
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}

start()
