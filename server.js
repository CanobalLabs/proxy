// You can use this code as long as you aren't ProdigyPNP. (if you are ProdigyPNP, )
const mockServer = require("mockttp").getLocal({
  https: {
    keyPath: "./certificates/key.key",
    certPath: "./certificates/cert.pem",
  },
});
const axios = require('axios').default;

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
          try {
              const response = await axios({
                  method: req.method,
                  url: `https://play.question.house${req.path}`,
                  headers: { ...req.headers, host: 'play.question.house' }, // Forward headers
                  data: await req.body.getJson() // Forward request body
              });
              return {
                  statusCode: response.status,
                  headers: response.headers,
                  json: response.data // Send back the response body
              };
          } catch (error) {
              console.error('Error forwarding request:', error.message);
              return {
                  statusCode: error.response ? error.response.status : 500,
                  body: error.message,
              };
          }
        }
        return {};
      });
  })
  .catch((err) => {
    console.log(err);
  });
