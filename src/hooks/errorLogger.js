export const logError = async (error, request, reply) => {
    console.log("An error occurred , came from onError hook");
    request.log.error({error: error, url: request.url, method: request.method}, 'Error occurred');
}