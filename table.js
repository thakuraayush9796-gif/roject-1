const http=require("http");
const student=[
  { id: 101, name: "Akaza", course: "BCA" },
  { id: 102, name: "Gyoko", course: "MCA" },
  { id: 103, name: "Muzan", course: "BTech" },
];
const page = {
    "/":0 ,
    "/student":0,
    "/api/result":0,
    "/help":0,
};
const myserver = http.createServer((req,res)=>{
    const url= url.req;
    if (url === "/") {
        
    }

    }
})