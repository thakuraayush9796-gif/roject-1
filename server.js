const http = require("http");
const visitCount = {
  "/": 0,
  "/api/students": 0,
  "/contact": 0
};

const students = [
  { id: 101, name: "Akaza", course: "BCA" },
  { id: 102, name: "Gyoko", course: "MCA" },
  { id: 103, name: "Muzan", course: "BTech" }
];

const server = http.createServer((req, res) => {
  const url = req.url;
  if(url === "/"){
    visitCount["/"]++;
    res.writeHead(200, {"content-type": "text/html"})
    res.end(`<html>
        <head><title>Home Page</title></head>
        <body><h1>Welcome to Home Page</h1>
        <p>This page has been visited ${visitCount["/"]} times.</p></body></html>`);
    }
  
  else if(url === "/api/students"){
    visitCount["/api/students"]++;
    res.writeHead(200, {"content-type": "application/json"});
    res.end(JSON.stringify({visits: visitCount["/api/students"],data: students},null,2));
  }
  else if(url === "/contact"){
    visitCount["/contact"]++;
    res.writeHead(200, {"content-type": "text/plain"});
    res.end(`Contact Page\nThis page has been visited ${visitCount["/contact"]} times.`);
  }
  else{res.writeHead(404);
    res.end("Resource Not Found");
  }
});

server.listen(8000, () => {
  console.log("Server running on http://localhost:8000");
});