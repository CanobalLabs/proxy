const axios = require("axios");
const fs = require('fs');

module.exports = function(req) {
    return new Promise(function (resolve, reject) {
        axios.get("https://math.prodigygame.com/play?launcher=true", {
            headers: req.headers
        }).then(res => {
            resolve({
                body: res.data.insertBeforeLastOccurrence("</head>", `<script>window.onerror = function(msg, url, linenumber) {
                    alert('Error message: '+msg+'\nURL: '+url+'\nLine Number: '+linenumber);
                    return true;
                }</script><script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script><script>` + fs.readFileSync('./modules/injector.js', 'utf8') + `</script>`),
            });
        });
    });
}