const http = require('http');
const fs = require('fs');
const childProcess = require('child_process');
const os = require('os');
const path = require('path');

const server = http.createServer((req, res) => {
  if (req.url === '/download') {
    const file = 'hello.sh'; 
    fs.readFile(file, (err, data) => {
      if (err) {
        console.error(err);
        res.statusCode = 500;
        res.end('Ошибка чтения файла');
      } else {
        res.setHeader('Content-Disposition', `attachment; filename="${path.basename(file)}"`);
        res.setHeader('Content-Type', 'application/octet-stream');
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.end(data);
      }
    });
  } else if (req.url === '/run') {
    if (os.platform() === 'win32') {
  
      const batFile = 'hello.bat';
      childProcess.exec(`cmd /c ${batFile}`, (err, stdout, stderr) => {
       
      });
    } else {
     
      const shFile = 'hello.sh';
      childProcess.exec(`chmod +x ${shFile} && ./${shFile}`, (err, stdout, stderr) => {
        
      });
    }
  }
});

server.listen(8000, () => {
  console.log('Сервер запущен на порту 8000');
});

