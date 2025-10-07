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

fastify.post('/recommend', async (request, reply) => {
  const randomItem = items[Math.floor(Math.random() * items.length)]
  
  return {
    item_id: randomItem.id,
    item_name: randomItem.name,
    timestamp: new Date().toISOString()
  }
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
