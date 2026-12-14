const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const port=Number(process.env.PORT||3000);
const files={'/':['index.html','text/html; charset=utf-8'],'/index.html':['index.html','text/html; charset=utf-8'],'/wheel.jpg':['wheel.jpg','image/jpeg']};
http.createServer((req,res)=>{const entry=files[req.url.split('?')[0]];if(!entry){res.writeHead(404);return res.end('Not found')}res.writeHead(200,{'Content-Type':entry[1],'X-Content-Type-Options':'nosniff'});fs.createReadStream(path.join(__dirname,entry[0])).pipe(res)}).listen(port,'0.0.0.0',()=>console.log('Web server listening on '+port));
