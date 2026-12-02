/*//Express.js (or simply Express) is the most popular Node.js web application framework, designed for building web applications and APIs.

const express = require("express");
const app = express();

app.use(express.json());

app.post("/users" , (req, res) => {
    const user = req.body;
    res.status(201).json({
        message:"User received",
        user:user
    })
});

app.post("/users1" , (req, res) => {
    const user = req.body;
    res.status(202).json({
        message:"User received",
        user:user
    })
})

//Custom logging middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.get("/" , (req, res) => {
    res.send("Home Page");
})

//app.get("/" , (req, res) => {
  //  res.send("Welcome to Express.js")
//});

app.get("/about" , (req, res) => {
    res.send("This is about page")
});

app.get("/Home" , (req, res) => {
    res.send("This is Home page")
});

//Route Parameters
app.get("/users/:usersId" , (req, res) => {
    res.send(`User Id: ${req.params.usersId}`);
})

//Query Parameters
app.get("/products" , (req, res) => {
    const category = req.query.category;
    res.json({category: category});
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
*/


const express = require("express");
const app = express();

app.use(express.json());

let products = [
{
    id:1,
    name:"Keyboard",
    price:"800"
},
{
    id:2,
    name:"Mouse",
    price:"400"
},
{
    id:3,
    name:"Printer",
    price:"8000"
}
];

//Read all Products
app.get("/products", (req, res) => {
    res.json(products);
});

//Read one product
app.get("/products/:id" , (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(item => item.id === id)
    if(!product)
    {
        return res.status(404).json({error: "Product not found "});
    }
    res.json(product);
});

// Create a product
app.post("/products", (req, res) => {
    const { name, price } = req.body;
    if(typeof name !== "string" || name.trim() === "" || typeof price !== "number" || price < 0)
    {
        return res.status(400).json({
        error: "Provide a non-empty name and a non-negative numeric price"
        });
    }
    const product = {
        id: products.length
            ? Math.max(...products.map(item => item.id)) + 1
            : 1,
        name: name.trim(),
        price
    };
    products.push(product);
    res.status(201).json(product);
});

//Update a product
app.patch("/products/:id" , (req, res)=> {
    const id = Number(req.params.id);
    const product = products.find(item => item.id === id);
    if(!product)
    {
        return res.status(404).json({error:"Product not found"})
    }
    const {name , price} = req.body;
    if(name !== undefined)
    {
        if(typeof name !== "string" || name.trim() === "")
        {
            return res.status(400).json({error:"Name must be non-empty set"});
        }
        product.name = name.trim();
    } 
    if(price !== undefined)
    {
        if(typeof price !== "number" || price<0)
        {
            return res.status(400).json({error:"Price must be a non-negative number"});
        }
        product.price = price;
    }
    res.json(product);

});

//Delete a product
app.delete("/products/:id" , (req, res) => {
    const id = Number(req.params.id);
    const index = products.findIndex(item => item.id === id);
    if(index === -1)
    {
        return res.status(404).json({error:"Product not found"});
    }
    products.splice(index, 1)
    res.status(204).end()
});

//404 handler
app.use((req, res) => {
    res.status(404).json({error:"Route not found"});
});

app.listen(3001, () => {
    //console.log("port running to localhost:3001");
    console.log("Practice CRUD server running at http://localhost:3001");
});
