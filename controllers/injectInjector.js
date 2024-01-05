module.exports = function (mockServer) {
  mockServer.forGet("https://api-quiz.hype.space/config/public").always().thenCallback((req) => {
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

  mockServer.forPost("https://api-quiz.hype.space/verifications/0").always().thenCallback((req) => {
    return {
      json: { auth: null },
    };
  });

  mockServer.forPost("https://api-quiz.hype.space/verify-existing-phone/0").always().thenCallback((req) => {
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

  mockServer.forPost("https://api-quiz.hype.space/users/provider-auth").always().thenCallback((req) => {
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
};
