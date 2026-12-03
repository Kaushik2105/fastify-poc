import Fastify from 'fastify';
import fastifyPg from '@fastify/postgres'
import userRouter from './src/routes/user.route.js';


const fastify = Fastify({
    logger: true
})

fastify.register(fastifyPg, {
    connectionString: process.env.CONNECTION_URL
})

fastify.get('/', async (request, reply) => {
    reply.send({message: 'Hello World!'})
})

fastify.register(userRouter);

fastify.get('/about', async (request, reply) => {
    reply.send({
        message: 'This is a Fastify server example, as I\'m learning Fastify. It is a fast and low overhead web framework for Node.js.'
    })
})

const start = async () => {
    const PORT = process.env.PORT || 4000;
    try {
        await fastify.listen({port: PORT})
        console.log(`Server is running on port ${PORT}`)
    } catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
}

start();