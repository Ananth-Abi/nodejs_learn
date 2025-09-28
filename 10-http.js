const http = require('http');

/*const server = http.createServer((req, res) => {
    console.log(req);
    res.write('Welcome to our web page');
    res.end();
});*/

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        /*res.write("Welcome to Home page");
        res.end();*/
        res.end("Welcome to Home page");
    } else if (req.url === '/about') {
        /*res.write("here is our short history")
        res.end();*/
        res.end("here is our short history");
    } else {
        res.end(`
            <h1>Oops!</h1>
            <p>We can't find the page that you're looking for</p>
            <a href='/'>Back to home</a>
        `);
    }
})

// port where the server is running
server.listen(5000);