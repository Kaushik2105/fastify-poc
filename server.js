import Fastify from 'fastify';
import dbPlugin from './src/plugins/db.js'
import userRouter from './src/routes/user.route.js';
import {logIncoming, logCompleted} from './src/hooks/requestLogger.js'
import {logError} from './src/hooks/errorLogger.js'
import productRouter from './src/routes/product.route.js'
import fp from 'fastify-plugin'
import authPlugin from './src/plugins/auth.js'


const fastify = Fastify({
    logger: true
})

fastify.register(dbPlugin)

fastify.addHook('onRequest', logIncoming)
fastify.addHook('onResponse', logCompleted)
fastify.addHook('onError', logError)

fastify.get('/', async (request, reply) => {
    reply.send({message: 'Hello World!'})
})

fastify.register(authPlugin)

fastify.register(userRouter);
fastify.register(productRouter)


// fastify.register(async (instance) => {
//     instance.decorate('secret', 'only inside the plugin');
//     instance.get('/a', async()=> ({
//         secret: instance.secret
//     }))
// })

fastify.register(fp(async (instance) => {
    instance.decorate('secret', 'shared from the root scope');
    instance.get('/a', async()=> ({
        secret: instance.secret
    }))
}))

fastify.register(async (instance) => {
    instance.get('/b', async() => ({
        secret: instance.secret
    }))
})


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