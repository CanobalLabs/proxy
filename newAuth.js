const jwt = require('jsonwebtoken');

module.exports = function newAuth(username) {
    const tokenPayload = {
        userId: 0,
        username,
        avatarUrl: '',
        token: null,
        roles: [],
        client: null,
        guestId: null,
        v: 1
    }
    const JWT_OPTIONS = { expiresIn: '90 days', issuer: 'hqtvquiz/1' };
    const token = jwt.sign(tokenPayload, 'hqtv-revive-nodb', JWT_OPTIONS);
    
    return {
        userId: 0,
        username,
        admin: true,
        tester: false,
        guest: false,
        avatarUrl: 'https://cdn.canobal.com/hqtv/da/gold.png',
        loginToken: '',
        accessToken: token,
        authToken: token,
        canEnterReferral: false,
        wasReferralDenied: true
    }
}