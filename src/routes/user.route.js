import { authHandler } from "../hooks/auth.js";

const createUserSchema = {
    body: {
        type:'object',
        required: ['name', 'email', 'password'],
        properties: {
            name: { type: 'string' },
            email: { type: 'string', format: 'email' },
            password: { type: 'string', minLength: 6 }
        }
    },
    response: {
        201: {
            type: 'object',
            properties: {
                id: { type: 'string' },
                name: { type: 'string' },
                email: { type: 'string', format: 'email' }
            }
        }
    }
}

const userRouter = async (fastify, options) => {
    fastify.post('/api/users', {schema: createUserSchema}, (request, reply) => {
        reply.code(201);
        return {
            message: 'User created successfully',
            id: request.body.id,
            name: request.body.name,
            email: request.body.email
        }
    })

    fastify.get('/api/users', async(req, reply) => {
        console.log('This is a request when it\'s accessing the function (taking reference from requestLogger hooks to understand the flow)');
        try {
            const {rows} = await fastify.pg.query('SELECT "firstName", "lastName", email, phone, role FROM users')
            reply.send({
                message: 'User data fetched successfully',
                data: rows
            })
        } catch (err) {
            reply.code(500).send({
                message: 'Error fetching user data',
                error: err.message
            })
        }
    })

    fastify.post('/api/wishlists', async(req, reply) => {
        try {
            const { id, userId, productId, createdAt, updatedAt} = req.body;
            const data = await fastify.pg.query ('INSERT INTO wishlists (id, "userId", "productId", "createdAt", "updatedAt") VALUES ($1, $2, $3, $4, $5)', [id, userId, productId, createdAt, updatedAt])
            reply.send({
                message: 'Wishlist item added successfully',
                data: {
                    "id": id,
                    "userId": userId,
                    "productId": productId,
                    "createdAt": createdAt,
                    "updatedAt": updatedAt
                }
            })
            console.log('Wishlist item added successfully:', data)
        } catch (err) {
            reply.code(500).send({
                message: 'Error adding wishlist item',
                error: err.message
            })
        }
    })

    fastify.get('/api/wishlists/:id', {preHandler: authHandler}, async (req, reply) => {
        try {
            const {id} = req.params;
            if(!id) {
                const {rows} = await fastify.pg.query('SELECT * from wishlists')
                reply.send({
                    message: 'All wishlist items fetched successfully',
                    data: rows
                })
            } else {
                console.log("id -=----------------->", id);
                const {rows} = await fastify.pg.query('SELECT w."userId", w."productId", u."firstName", u."lastName", p.name from wishlists as w JOIN users as u ON u.id = w."userId" JOIN products as p ON p.id = w."productId" WHERE w.id = $1', [id])
                // const userName = await fastify.pg.query('SELECT "firstName", "lastName" from users WHERE id = $1', [rows[0].userId])
                // const productName = await fastify.pg.query('SELECT name from products WHERE id = $1', [rows[0].productId])
                // console.log('username -------> ', userName);
                // console.log('productName -------> ', productName);
                // console.log("rows column -------------------->", rows);
                reply.send({
                    success: true,
                    message: `${rows[0].firstName} ${rows[0].lastName} has added ${rows[0].name} to their wishlist`,
                    data: rows,
                    user: `${rows[0].firstName} ${rows[0].lastName}`,
                    product: rows[0].name
                })
            }
        } catch (err) {
            reply.code(500).send({
                sucess:false,
                error: err.message
            })
        }
    })
}

export default userRouter;