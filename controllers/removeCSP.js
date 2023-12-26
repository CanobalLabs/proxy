module.exports = function(mockServer) {
    mockServer.forGet(/^https:\/\/.*\.prodigygame\.com\/.*$/).thenPassThrough({ transformResponse: { updateHeaders: { "content-security-policy": "", "x-frame-options": "" } } });
}