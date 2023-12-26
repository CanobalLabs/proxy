module.exports = function (mockServer) {
    mockServer.forGet(/^https:\/\/code\.prodigygame\.com\/code\/.*\/game\.min\.js$/).thenReply(428, "");
}