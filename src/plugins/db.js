import fp from 'fastify-plugin'
import fastifyPg from '@fastify/postgres'

export default fp(async (fastify, options) => {
    await fastify.register(fastifyPg, {
        connectionString: process.env.CONNECTION_URL
    })
})