const express = require('express')
const app = express()
const hostname = '127.0.0.1'
const port = 3000;
app.get('/' , (req,res) =>
{
    res.send('hello world!') ;
});
app.listen(port, hostname, () => {
    console.log('server running at http://${hostname}:${port}/');

});
setInterval(() => {
    console.log('heartbeat: server is still running...')
}, 3000);