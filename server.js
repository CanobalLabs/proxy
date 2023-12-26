// You can use this code as long as you aren't ProdigyPNP. (if you are ProdigyPNP, )
const mockServer = require('mockttp').getLocal({
    https: {
        keyPath: './certificates/ProdigyX.key',
        certPath: './certificates/ProdigyX.pem'
    }
});

String.prototype.insertBeforeLastOccurrence = require('./helpers/insertBeforeLastOccurrence');

mockServer.start().then(() => {
    console.log("Proxy available at " + mockServer.url);
    mockServer.forAnyRequest().thenCallback((req) => {
        console.log(req.url);
        return {}
    });
    require("./controllers/allowRequests")(mockServer);
    require("./controllers/allowWebsockets")(mockServer);
    
    require("./controllers/removeCSP")(mockServer);
    require("./controllers/blockDefault")(mockServer);
    require("./controllers/injectInjector")(mockServer);
}).catch(err => {
    
})