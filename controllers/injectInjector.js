module.exports = function (mockServer) {
  mockServer.forGet("https://api-quiz.hype.space/config/public").thenCallback((req) => {
    return {
      body: {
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

  mockServer.forPost("https://api-quiz.hype.space/verifications/0").thenCallback((req) => {
    return {
      body: { auth: null },
    };
  });

  mockServer.forPost("https://api-quiz.hype.space/verify-existing-phone/0").thenCallback((req) => {
    return {
      body: {
        verificationId: "0",
        phone: "[code is 1234]",
        retrySeconds: Number.MAX_SAFE_INTEGER,
        expires: "",
        callsEnabled: false,
      },
    };
  });
};
