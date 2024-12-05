// You can use this code as long as you aren't ProdigyPNP. (if you are ProdigyPNP, )
const mockServer = require("mockttp").getLocal({
  https: {
    keyPath: "./certificates/key.key",
    certPath: "./certificates/cert.pem",
  },
});

mockServer
  .start(80)
  .then(() => {
    console.log("Proxy available at " + mockServer.url);
    mockServer
      .forAnyRequest()
      .always()
      .thenCallback(async (req) => {
        console.log(req.url);

        const url = new URL(req.url);
        if (url.hostname == 'api-quiz.hype.space') {
          return {
            statusCode: 301, // HTTP status code for permanent redirect
            headers: {
              Location: 'https://play.question.house', // New URL to redirect to
            },
          };
        }
        return {};
      });
  })
  .catch((err) => {
    console.log(err);
  });
