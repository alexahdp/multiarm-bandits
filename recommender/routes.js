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

 /**
 * Epsilon-Greedy (Simplest)
 * How it works:
 * • With probability ε (epsilon): explore random item
 * • With probability 1-ε: exploit best performing item
 * Pros: Simple, fast, works well with stationary rewards
 * Cons: Fixed exploration rate, doesn't adapt to uncertainty
 */
function predict_0(items, epsilon = 0.1) {
  if (Math.random() < epsilon) {
    return items[Math.floor(Math.random() * items.length)]
  } else {
    return items.reduce((best, item) => 
      item.averageReward > best.averageReward ? item : best
    )
  }
}

/**
 * Upper Confidence Bound (UCB) (Recommended)
 *
 * How it works:
 * • Calculates confidence interval for each item's reward
 * • Selects item with highest upper confidence bound
 * • Automatically balances exploration/exploitation
 *
 * Formula: UCB = averageReward + sqrt(2 * ln(totalRequests) / itemRequests)
 *
 * Pros: Adaptive exploration, theoretical guarantees, no parameters to tune
 * Cons: Slightly more complex
 * @returns 
 */
function predict_1(items, epsilon = 0.1) {
  return items.map(item => ({
    ...item,
    ucbScore: item.averageReward + 
      Math.sqrt(2 * Math.log(totalRequests) / item.totalRecommendations)
  })).reduce((best, item) => 
    item.ucbScore > best.ucbScore ? item : best
  )
}

/**
 * Thompson Sampling (Advanced)
 * How it works:
 * - Models each item's reward as a probability distribution
 * - Samples from each distribution and picks highest sample
 * - Uses Beta distribution for binary rewards
 * 
 * Pros: Bayesian approach, handles uncertainty well, often best performance
 * Cons: More complex, requires understanding of probability distributions
 */
function predict(items) {
  return items.map(item => ({
    ...item,
    sample: betaDistribution(
      item.totalRewards + 1,           // Alpha (successes + 1)
      item.totalRecommendations - item.totalRewards + 1  // Beta (failures + 1)
    )
  })).reduce((best, item) => 
    item.sample > best.sample ? item : best
  )
}

function betaDistribution(alpha, beta) {
  // Simple approximation using normal distribution
  const mean = alpha / (alpha + beta)
  const variance = (alpha * beta) / ((alpha + beta) ** 2 * (alpha + beta + 1))
  const stdDev = Math.sqrt(variance)
  
  // Box-Muller transform for normal distribution
  const u1 = Math.random()
  const u2 = Math.random()
  const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
  
  // Convert to beta distribution approximation
  let sample = mean + stdDev * z
  return Math.max(0, Math.min(1, sample)) // Clamp to [0,1]
}

export default async function routes(fastify, options) {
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
      algorithm: 'epsilon-greedy'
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
}
