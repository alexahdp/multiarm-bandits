import Fastify from 'fastify'
import routes from './routes.js'

const fastify = Fastify({ logger: true })

await fastify.register(import('@fastify/cors'), {
  origin: true
})

await fastify.register(routes)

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
