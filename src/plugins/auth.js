import fp from 'fastify-plugin'

export default fp(async (fastify) => {
    fastify.decorateRequest('user', null);

    fastify.decorate('authenticate', async (req, reply) => {
        // console.log('request coming auth plugin and the token got is : ', req.headers.authorization)
        const okAuthorization = 'Bearer valid-token';
        if(req.headers.authorization != okAuthorization) {
            reply.code(401).send({
                success: false,
                message: 'Unauthorized access. Please provide a valid token.'
            })
            return;
        }
        req.user = { id: '54eb9119-8525-491f-ae09-44981a0c123c' , role: 'user'}
    })
})