let express = require("express");
let cors = require("cors");

let app = express();

app.use(cors());
app.get("/ping",(req,res)=>res.send("Please Number To Do"));

app.get("/num",(req,res)=>
{
    let str = req.query.number;
    let n = parseInt(str);
    let Fact = 1;
    for(let i=1;i<=n;i++)
    {
        Fact= Fact*i;
    }
    res.send(`Factorial is ${Fact}`)
});

app.listen(9000,()=>{console.log("Express is Ready")});