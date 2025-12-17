const http=require('http')

const server=http.createServer((req,res)=>{
    res.writeHead(200,{'Content-type':'text/html'})

    if(req.url==='/'){
        res.end('<h1>Home</h1>')
    }
    else if(req.url=== '/about'){
        res.end('<h1>about</h1>')
    }
    else if(req.url=== '/contact'){
        res.end('<h1>contact</h1>')
    }
    else if(req.url=== '/pricing'){
        res.end('<h1>pricing</h1>')
    }
})

server.listen(3001, () => {
  console.log('Server running at http://localhost:3001');
});
