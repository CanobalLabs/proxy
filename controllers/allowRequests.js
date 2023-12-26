module.exports = function(mockServer) {
    mockServer.forAnyRequest().always().thenPassThrough();
}