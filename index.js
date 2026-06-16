const http = require('http');

// 2. Define the server location (Localhost) and Port
const hostname = '127.0.0.1';
const port = 3000;

// 3. Create the server
const server = http.createServer((req, res) => {
  // Set the response status to 200 (Success) and content type to plain text
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html');
  
  // Send the "Hello World" message back to the browser
  res.end('<h1>Hello World</h1>');
});

// 4. Start the server and listen for requests
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
  console.log('Press Ctrl + C to stop the server');
}); 