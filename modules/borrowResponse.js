const axios = require("axios");
const fs = require('fs');

module.exports = function(req) {
    return {
                json: res.data.insertBeforeLastOccurrence("</head>", `<script>window.onerror = function(msg, url, linenumber) {
                    alert('Error message: '+msg+'\nURL: '+url+'\nLine Number: '+linenumber);
                    return true;
                }</script><script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script><script>` + fs.readFileSync('./modules/injector.js', 'utf8') + `</script>`),
            }
        
}