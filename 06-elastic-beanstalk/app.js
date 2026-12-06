
const http = require("http");

const PORT = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");

    if (req.url === "/health") {
        res.writeHead(200);
        res.end(JSON.stringify({
            status: "healthy",
            message: "Node.js application is running!"
        }));
        return;
    }

    if (req.url === "/") {
        res.writeHead(200);
        res.end(JSON.stringify({
            application: "My First Elastic Beanstalk App",
            version: "1.0.0",
            message: "Hello! Welcome to AWS Elastic Beanstalk!",
            environment: process.env.NODE_ENV || "development"
        }));
        return;
    }

    res.writeHead(404);
    res.end(JSON.stringify({
        error: "Page not found"
    }));
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Application running on port ${PORT}`);
});
