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
      .thenCallback((req) => {
        console.log(req.url);

        if (req.url == "https://api-quiz.hype.space/config/public") {
          return {
            json: {
              verification: {
                provider: "p1",
              },
              showReferrals: false,
              telemetry: {
                enabled: true,
                batchSize: 1,
                host: "https://hq.canobal.com",
              },
            },
          };
        } else if (req.url.startsWith("https://api-quiz.hype.space/verifications/verify-existing-phone")) {
          return {
            json: {
              verificationId: "0",
              phone: "[code is 1234]",
              retrySeconds: Number.MAX_SAFE_INTEGER,
              expires: "",
              callsEnabled: false,
            },
          };
        } else if (req.url.startsWith("https://api-quiz.hype.space/verifications/")) {
          return {
            json: { auth: null },
          };
        } else if (req.url.startsWith("https://api-quiz.hype.space/users/provider-auth")) {
          return {
            json: {
              userId: 0,
              username: "Temporary User",
              admin: true,
              tester: false,
              guest: false,
              avatarUrl: "https://hq.canobal.com/user.png",
              loginToken: "",
              accessToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjAsInVzZXJuYW1lIjoiVGVtcG9yYXJ5IFVzZXIiLCJhdmF0YXJVcmwiOiIiLCJ0b2tlbiI6bnVsbCwicm9sZXMiOltdLCJjbGllbnQiOm51bGwsImd1ZXN0SWQiOm51bGwsInYiOjF9.3cOOwGOv06PWhx50VK5iofOms52Ez0NlGdOuYgwcDGE",
              authToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjAsInVzZXJuYW1lIjoiVGVtcG9yYXJ5IFVzZXIiLCJhdmF0YXJVcmwiOiIiLCJ0b2tlbiI6bnVsbCwicm9sZXMiOltdLCJjbGllbnQiOm51bGwsImd1ZXN0SWQiOm51bGwsInYiOjF9.3cOOwGOv06PWhx50VK5iofOms52Ez0NlGdOuYgwcDGE",
              canEnterReferral: false,
              wasReferralDenied: true,
            },
          };
        } else if (req.url.startsWith("https://api-quiz.hype.space/usernames/available")) {
          return {
            json: {},
          };
        } else if (req.url.startsWith("https://api-quiz.hype.space/users")) {
          console.log("HERE");
          return {
            json: {
              userId: 0,
              username: "Temporary User",
              admin: true,
              tester: false,
              guest: false,
              avatarUrl: "https://hq.canobal.com/user.png",
              loginToken: "",
              accessToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjAsInVzZXJuYW1lIjoiVGVtcG9yYXJ5IFVzZXIiLCJhdmF0YXJVcmwiOiIiLCJ0b2tlbiI6bnVsbCwicm9sZXMiOltdLCJjbGllbnQiOm51bGwsImd1ZXN0SWQiOm51bGwsInYiOjF9.3cOOwGOv06PWhx50VK5iofOms52Ez0NlGdOuYgwcDGE",
              authToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjAsInVzZXJuYW1lIjoiVGVtcG9yYXJ5IFVzZXIiLCJhdmF0YXJVcmwiOiIiLCJ0b2tlbiI6bnVsbCwicm9sZXMiOltdLCJjbGllbnQiOm51bGwsImd1ZXN0SWQiOm51bGwsInYiOjF9.3cOOwGOv06PWhx50VK5iofOms52Ez0NlGdOuYgwcDGE",
              canEnterReferral: false,
              wasReferralDenied: true,
            },
          };
        } else if (req.url.startsWith("https://api-quiz.hype.space/config")) {
          return {
            json: require("./config.json"),
          };
        } else if (req.url.startsWith("https://api-quiz.hype.space/terms-agreement")) {
          return {
            json: {},
          };
        } else if (req.url.startsWith("https://api-quiz.hype.space/shows/schedule")) {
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
        } else if (req.url.startsWith("https://api-quiz.hype.space/opt-in")) {
          return {
            json: {
              opts: [
                {
                  title: "HQ Trivia",
                  opt: "hq-general",
                  in: "Subscribe",
                  out: "Subscribed",
                  onboardingDescription: "Play trivia to win cash",
                  opted: true,
                },
                {
                  title: "HQ Words",
                  opt: "hq-words",
                  in: "Subscribe",
                  out: "Subscribed",
                  onboardingDescription: "Answer word puzzles to win cash",
                  opted: true,
                },
              ],
            },
          };
        }
        return {};
      });

    mockServer.forAnyRequest().always().thenPassThrough();

    mockServer
      .forGet("https://api-quiz.hype.space/config/public")
      .always()
      .thenCallback((req) => {
        return {
          json: {
            verification: {
              provider: "p1",
            },
            showReferrals: false,
            telemetry: {
              enabled: true,
              batchSize: 1,
              host: "https://hq.canobal.com",
            },
          },
        };
      });

    mockServer
      .forPost("https://api-quiz.hype.space/verifications/0")
      .always()
      .thenCallback((req) => {
        return {
          json: { auth: null },
        };
      });

    mockServer
      .forPost("https://api-quiz.hype.space/verify-existing-phone")
      .always()
      .thenCallback((req) => {
        console.log(req);
        return {
          json: {
            verificationId: "0",
            phone: "[code is 1234]",
            retrySeconds: Number.MAX_SAFE_INTEGER,
            expires: "",
            callsEnabled: false,
          },
        };
      });

    mockServer
      .forPost("https://api-quiz.hype.space/users/provider-auth")
      .always()
      .thenCallback((req) => {
        return {
          json: {
            userId: 0,
            username: "Temporary User",
            admin: true,
            tester: false,
            guest: false,
            avatarUrl: "https://hq.canobal.com/user.png",
            loginToken: "",
            accessToken: token,
            authToken: token,
            canEnterReferral: false,
            wasReferralDenied: true,
          },
        };
      });
  })
  .catch((err) => {
    console.log(err);
  });
