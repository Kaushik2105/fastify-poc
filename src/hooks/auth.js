const validateToken = () => {
    return new Promise((resolve, reject) => {
        // I'm learning currently that's why just using resolve and reject just to know the working.
        // resolve();
        reject(new Error('Token validation unsuccessful. Please provide a valid token.'));
    })
}


export const authHandler = (request, reply, done) => {
        console.log("Checking authentication for user routes...");
        validateToken().then(() => {
            console.log("Authentication successful.");
            done();
        }).catch((err) => {
            console.error("Authentication failed:", err.message);
            reply.code(401).send({
                success: false,
                message: 'Authentication failed',
                error: err.message})
        })
    }