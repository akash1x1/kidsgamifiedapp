const express = require("express");
const app = express();
const path = require("path");
const ejs = require("ejs"); // Use EJS properly
const collection = require("./mongodb");

app.use(express.json()); // Middleware to parse JSON
app.use(express.urlencoded({ extended: true })); // Middleware to parse form data

app.set("view engine", "ejs"); // Set EJS as the template engine
app.set("views", path.join(__dirname, "views")); // Define views directory
app.use(express.urlencoded({edxtended:false}))

app.get("/", (req, res) => {
    res.render("app");
});

app.get("/login", (req, res) => {
    res.render("login");
});

app.get("/sign", (req, res) => {
    res.render("sign");
});

app.get("/mathsage2", (req, res) => {
    res.render("mathsage2");
});

app.get("/readingage1", (req, res) => {
    res.render("readingage1");
});

app.get("/g2g1maths", (req, res) => {
    res.render("g2g1maths");
});

app.get("/age1", (req, res) => {
    res.render("age1");
});

app.get("/age2", (req, res) => {
    res.render("age2");
});

app.get("/mathsage1", (req, res) => {
    res.render("mathsage1");
});

app.get("/g1g1maths", (req, res) => {
    res.render("g1g1maths");
});

app.get("/g1g2maths", (req, res) => {
    res.render("g1g2maths");
});

app.get("/g1g1read", (req, res) => {
    res.render("g1g1read");
});

app.get("/g1g2read", (req, res) => {
    res.render("g1g2read");
});

app.get("/g2g2maths", (req, res) => {
    res.render("g2g2maths");
});

app.get("/readingage2", (req, res) => {
    res.render("readingage2");
});

app.get("/g2g1read", (req, res) => {
    res.render("g2g1read");
});

app.get("/g2g2read", (req, res) => {
    res.render("g2g2read");
});
app.get("/ageselection", (req, res) => {
    res.render("ageselection");
});


app.post("/sign", async (req, res) => {
    try {
        const data = {
            username: req.body.username,
            email: req.body.email,
            password: req.body.password
            
        };

        await collection.insertMany([data]);
        res.render("ageselection");
    } catch (error) {
        console.error("Error inserting data:", error);
        res.status(500).send("Internal Server Error");
    }
});

app.post("/login", async (req, res) => {
try{
    const check=await collection.findOne({name:req.body.name})
if(check.password===req.body.password){
    res.render("ageselection.ejs")

}else{
    res.send("Wrong Password")
}


  
}catch{
res.send("Wrong Details")
}
  
});



app.listen(3000, () => {
    console.log("Server running on port 3000");
});
