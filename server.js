// You can use this code as long as you aren't ProdigyPNP. (if you are ProdigyPNP, )
const mockServer = require('mockttp').getLocal({
  https: {
      keyPath: './certificates/key.key',
      certPath: './certificates/cert.pem'
  }
});


mockServer.start(process.env.PORT || 80).then(() => {
  console.log("Proxy available at " + mockServer.url);
  mockServer.forAnyRequest().always().thenCallback((req) => {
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
    console.log("HERE")
    return {
      json: {
        userId: 0,
        username: "Temporary User",
        admin: true,
        tester: false,
        guest: false,
        avatarUrl: 'https://hq.canobal.com/user.png',
        loginToken: '',
        accessToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjAsInVzZXJuYW1lIjoiVGVtcG9yYXJ5IFVzZXIiLCJhdmF0YXJVcmwiOiIiLCJ0b2tlbiI6bnVsbCwicm9sZXMiOltdLCJjbGllbnQiOm51bGwsImd1ZXN0SWQiOm51bGwsInYiOjF9.3cOOwGOv06PWhx50VK5iofOms52Ez0NlGdOuYgwcDGE",
        authToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjAsInVzZXJuYW1lIjoiVGVtcG9yYXJ5IFVzZXIiLCJhdmF0YXJVcmwiOiIiLCJ0b2tlbiI6bnVsbCwicm9sZXMiOltdLCJjbGllbnQiOm51bGwsImd1ZXN0SWQiOm51bGwsInYiOjF9.3cOOwGOv06PWhx50VK5iofOms52Ez0NlGdOuYgwcDGE",
        canEnterReferral: false,
        wasReferralDenied: true
    }
    }
} else if (req.url.startsWith("https://api-quiz.hype.space/config")) {
  return {
    json: {
      minVersion: {
          ios: '1.5.12',
          android: '1.41.0'
      },
      recommendedVersion: {
          ios: '1.5.3',
          android: '1.41.0'
      },
      wave: {
          outOfGameEnabled: false
      },
      payouts: {
          active: false,
          mode: 'live',
          threshold: '$5'
      },
      batchSize: 50,
      easterEggs: {
          makeItRain: {
              enabled: false,
              interval: 2592000
          }
      },
      streamConfiguration: {
          allowsReconnect: true,
          allowsMultipleStreams: false,
          downStepFloor: 1,
          upStepCeil: 25,
          isDownStepEnabled: true,
          isUpStepEnabled: true,
          downStepSampleSize: 10,
          upStepSampleSize: 60,
          hlsEnabled: false,
          android: {
              maxStepUps: 5,
              maxDeviation: 80,
              optimalMillisecondsFromLiveEdge: 1000,
              minimumMillisecondsBufferToStart: 1000
          },
          ios: {
              hlsEnabled: false
          }
      },
      bandwidthCheck: 'https://hq.canobal.com/logo.png',
      watchdogEnabled: false,
      elPromptMs: 5000,
      friends: {
          answerSharingEnabled: false,
          statusSharingEnabled: false,
          resultSharingEnabled: false,
          incomingRequestPollIntervalMs: 60000,
          maxFriendAnswersPerQuestion: 5,
          maxFriendsAnswersPerChoice: 1000,
          maxAnswerSharingQuestions: 1000,
          minIOsVersion: 'iOS/1.2.9 b1',
          minIOsDevVersion: 'iOS-Dev/1.0.0 b1',
          minIOsBetaVersion: 'iOS-Beta/1.0.0 b1',
          minAndroidVersion: 'Android/1.6.1',
          nearbyEnabled: false
      },
      dynamicPotClient: true,
      mpt: 4,
      achievements: {
          lobbyEnabled: false
      },
      blueMercuryEnabled: false,
      multipeerEnabled: false,
      inGameBlueMercury: false,
      newUserSportsOptIn: false,
      settings: true,
      productPlacements: null,
      inGameIapToolTip: {
          durationMs: 10000,
          times: 1000
      },
      buyBackInOverlay: {
          noAnswerDurationMs: 10000,
          wrongAnswerDurationMs: 10000
      },
      iapFlags: {
          prerollTooltip: true,
          ingameBuyBack: false,
          ingameBuyBackWords: false,
          ingameNextGame: false
      },
      oneSignalEnabled: true,
      ddStatsEnabled: false,
      erase1Enabled: true,
      maxErase1s: 8,
      erase1Cost: 2,
      newLobby: true,
      multimedia: {
          enabled: true,
          sfxVolumes: {
              image: 1,
              video: 0.25,
              audio: 0
          },
          duckSecs: 4
      },
      hqUniversityAction: '',
      betaUnlockEnabled: true,
      newPushFlow: true,
      showReferrals: false,
      cashReferrals: false,
      captchaUrl: 'https://www.hqtrivia.com/verify',
      superWheelEnabled: true,
      changeAnswer: true,
      keepPlaying: false,
      redEnigma: false,
      nonce: null,
      storeEnabled: false,
      storeIAPEnabled: false,
      tags: {
          cdnCanary: 'false'
      },
      sampleRate: 1,
      webStoreUrl: 'https://store.prod.hype.space/products',
      offairTriviaApplovinNetworkEnabled: false,
      offairTriviaTelemetryLogsEnabled: false,
      telemetry: {
          enabled: true,
          batchSize: 1,
          host: 'https://hq.canobal.com'
      },
      popularChoice: false,
      proGame: {
          enabled: false,
          areas: {
              us: {
                  blacklistedRegions: [
                      'az',
                      'ia',
                      'la',
                      'md'
                  ]
              }
          }
      }
    }
  }
} else if (req.url.startsWith("https://api-quiz.hype.space/terms-agreement")) {
  return {
    json: {}
  }
} else if (req.url.startsWith("https://api-quiz.hype.space/shows/schedule")) {
  return {
    json: {
      "shows": [],
      "announcements": [{
          "active": true,
          "type": "referral",
          "vertical": "general",
          "gameType": "trivia",
          "bgImageUrl": "https://cdn.canobal.com/vendors/logos/045d7a55-78b0-478a-bc2e-40184eb13d17.png",
          "bgVideoUrl": "https://cdn.canobal.com/vendors/logos/045d7a55-78b0-478a-bc2e-40184eb13d17.png",
          "width": 1048,
          "height": 1728
      }]
  }
  }
} else if (req.url.startsWith("https://api-quiz.hype.space/opt-in")) {
return {
  json: {
    "opts": [
      {
        "title": "HQ Trivia",
        "opt": "hq-general",
        "in": "Subscribe",
        "out": "Subscribed",
        "onboardingDescription": "Play trivia to win cash",
        "opted": true
      }
    ]
  }
}
}
      return {}
  });

  mockServer.forAnyRequest().always().thenPassThrough();
  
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
  
    mockServer.forPost("https://api-quiz.hype.space/verify-existing-phone").always().thenCallback((req) => {
      console.log(req)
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
  
  
}).catch(err => {
  console.log(err)
})