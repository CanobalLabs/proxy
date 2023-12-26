module.exports = function (mockServer) {
    mockServer.forGet("https://math.prodigygame.com/play").thenCallback((req) => require("../modules/borrowResponse")(req));
}