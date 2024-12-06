// You can use this code as long as you aren't ProdigyPNP. (if you are ProdigyPNP, )
const mockServer = require("mockttp").getLocal({
  https: {
    keyPath: "./certificates/key.key",
    certPath: "./certificates/cert.pem",
  },
});
const newAuth = require("./newAuth.js");

mockServer
  .start(80)
  .then(() => {
    console.log("Proxy available at " + mockServer.url);
    mockServer
      .forAnyRequest()
      .always()
      .thenCallback(async (req) => {
        console.log(req.url);

        if (req.url == "https://api-quiz.hype.space/config/public") {
          return {
            json: require("./views/config/public.json"),
          };
        }

        if (req.url.startsWith("https://api-quiz.hype.space/verifications/verify-existing-phone")) {
          return {
            json: require("./views/verifications/verify-existing-phone.json"),
          };
        }

        if (req.url.startsWith("https://api-quiz.hype.space/verifications/")) {
          return {
            json: { auth: null },
          };
        }

        if (req.url.startsWith("https://api-quiz.hype.space/users/provider-auth")) {
          const randomNum = Math.floor(Math.random() * 10000)
          return {
            json: newAuth("HQtie" + randomNum),
          };
        }

        if (req.url.startsWith("https://api-quiz.hype.space/usernames/available")) {
          return {
            json: {},
          };
        }

        if (req.url.startsWith("https://api-quiz.hype.space/users")) {
          return {
            json: newAuth((await req.body.getJson()).username?.trim() || "HQTV Guest"),
          };
        }

        if (req.url.startsWith("https://api-quiz.hype.space/config")) {
          return {
            json: require("./views/config/main.json"),
          };
        } else if (req.url.startsWith("https://api-quiz.hype.space/terms-agreement")) {
          return {
            json: {},
          };
        }

        if (req.url.startsWith("https://api-quiz.hype.space/shows/schedule")) {
          console.log(req.headers["x-hq-client"]);
          if (req.headers["x-hq-client"].includes("iOS")) {
            return {
              json: {
                shows: [],
                announcements: [
                  {
                    active: true,
                    type: "referral",
                    vertical: "general",
                    gameType: "trivia",
                    bgImageUrl: "https://play.question.house/Part2_iOS.png",
                    bgVideoUrl: "https://play.question.house/Part2_iOS.png",
                    width: 558,
                    height: 365,
                  },
                ],
              },
            };
          }
        }

        if (req.url.startsWith("https://api-quiz.hype.space/opt-in")) {
          return {
            json: {
              opts: require("./views/opts.json")
            },
          };
        }
        return {};
      });

    mockServer.forAnyRequest().always().thenPassThrough();
  })
  .catch((err) => {
    console.log(err);
  });
