const productSchema = {
    response: {
        200: {
            type: 'object',
            properties: {
                message: { type: 'string' },
                data: {type: 'array'}
            }
        }
    }
}

const productByIdSchema = {
    querystring: {
        type: 'object',
        required: ['id'],
        properties: {
            id: {type:'string', minLength: 5}
        }
    },
    response: {
        200: {
            type: 'object',
            required: ['success', 'message', 'data'],
            properties: {
                success: { type: 'boolean' },
                message: { type: 'string' },
                data: {
                    type: 'object',
                    properties: {
                        name: { type: 'string' },
                        description: { type: 'string' },
                        price: { type: 'number' },
                        images: { type: 'array', items: { type: 'string' }},
                        tags: {type: 'array', items: { type: 'string' }} 
                    }
                },
                apiRequestedBy: { type: 'string' }
            }
        }
    }
}


const productRouter = async (fastify, options) => {
    fastify.get('/api/products/list', { schema: productSchema}, async (req, reply) => {
        try {
            const {rows} = await fastify.pg.query('SELECT "name", "description", "price", "images", "tags" from products')
            reply.send({
                message: 'All products fetched successfully',
                data: rows
            })
        } catch (err) {
            reply.code(500).send({
                message: 'Error fetching products',
                error: err.message
            })
        }
    })

    fastify.get('/api/products', {preHandler: fastify.authenticate, schema : productByIdSchema}, async(req, reply) => {
        try {
            const {id} = req.query;
            console.log(`Fetching product with id: ${id}`);
            const {rows} = await fastify.pg.query('SELECT "name", "description", "price", "images", "tags" from products WHERE id = $1', [id])
            const user_rq = await fastify.pg.query('SELECT "firstName", "lastName" from users WHERE id = $1', [req.user.id])
            // console.log(`Query result for product with id ${id}:`, rows);
            // console.log('user----------->', user_rq);
            if (rows.length === 0) {
                reply.code(404).send({
                    success: false,
                    message: `Product with id ${id} not found`
                })
            }
            return reply.send({
                success: true,
                message: 'Product fetched Successfully',
                data: rows[0],
                apiRequestedBy: `${user_rq.rows[0].firstName} ${user_rq.rows[0].lastName} has made this request who have the role of ${req.user.role}`
            })
        } catch (err) {
            reply.code(500).send({
                success: false,
                message: `Error fetching product with id ${req.query.id}`,
                error: err.message
            })
        }
    })
}

export default productRouter;