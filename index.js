const http = require('http');
const fs = require('fs');
const myServer = http.createServer((req,res) =>{

    console.log(req.url);
    if(req.url === '/'){
        res.end('Welcome to home page');
    }
    else if (req.url === '/about'){
        res.end('About Page');
    }
    else{
        res.end('Page Not found');
    }
    fs.appendFile('log.txt',`user visited: ${req.url} at : ${new Date().toLocaleString()} \n`,(err)=>{
        if(err) throw err;
        console.log('log updated');
    });
})
myServer.listen('8001',()=>{
    console.log('Server Started: http://localhost:8001/');
})