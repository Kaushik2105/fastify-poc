export const logIncoming = (request, reply, done) => {
    console.log("This is a request when request is incoming");
    request.log.info({ method: request.method, url: request.url, body: request.body }, 'Incoming request');
    done()
}

export const logCompleted = (request, reply, done) => {
    console.log("This is a request when request is completed");
    request.log.info({ method: request.method, url: request.url, statusCode: reply.statusCode }, 'Request completed');
    done()
}