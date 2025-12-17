const http=require('http')
const fs=require('fs')

const server=http.createServer((req,res)=>{
    
    if(req.url==='/'){
        fs.readFile('home.txt',(err,data)=>{
            res.writeHead(200,{'Content-type':'text/plain'});
            res.end(data);
        });
    }
    else if(req.url==='/about'){
        fs.readFile('about.txt',(err,data)=>{
            res.writeHead(200,{'Content-type':'text/plain'});
            res.end(data);
        });
    }
    else if(req.url==='/contact'){
        fs.readFile('contact.txt',(err,data)=>{
            res.writeHead(200,{'Content-type':'text/plain'});
            res.end(data);
        });
    }
})

server.listen(3001, () => {
  console.log('Server running at http://localhost:3001');
});