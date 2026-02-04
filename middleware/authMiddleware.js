const isAuthenticated = (request, response, next) => {

    if (request.session.userId) {
        response.json({message:"You are already logged in, please do not repeat"});
        return;
    }

    next();
};

const isAllowed = (request, response, next) => {
    if(!request.session.userId) {
        response.json({error: "You don't have enough access"});
        return;
    }
    next();
}
export  {isAuthenticated, isAllowed};