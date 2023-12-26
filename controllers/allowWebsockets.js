module.exports = function(mockServer) {
    mockServer.forAnyWebSocket().thenPassThrough();
}