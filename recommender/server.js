import Fastify from 'fastify'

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

let clickData = []

fastify.get('/recommendations', async (request, reply) => {
  // Return all items as recommendations for now
  return {
    recommendations: items.map(item => ({
      item_id: item.id,
      item_name: item.name
    })),
    timestamp: new Date().toISOString()
  }
})

fastify.post('/feedback', async (request, reply) => {
  const { user_id, item_id, item_name } = request.body
  
  clickData.push({
    user_id,
    item_id,
    item_name,
    timestamp: new Date().toISOString()
  })
  
  fastify.log.info(`User ${user_id} clicked on ${item_name} (${item_id})`)
  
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
