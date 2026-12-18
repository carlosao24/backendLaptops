const express = require("express")
const app = express()
const PUERTO = 3000

app.use(express.json());

app.post("/laptops", (req, res)=>{
    req.body.id = 1
    console.log(req.body)
    res.send(req.body)
})

app.get("/laptops/:id", (req, res)=>{
    const laptop = {
        "id": req.params.id,
        "marca": "Alienware",
        "procesador": "Intel Core i9",
        "memoria": "32GB",
        "disco": "1 TB"
    }
    res.send(laptop)
})

app.get("/laptops", (req, res)=>{
    const laptops = [
        {"id": 1, "marca": "Asus gaming", "procesador": "Ryzen 7000", "memoria": "32GB", "disco": "1 TB"},
        {"id": 2, "marca": "Lenovo Ideapad", "procesador": "Intel Core i7", "memoria": "16GB", "disco": "512 GB"},
        {"id": 3, "marca": "HP Pavilion", "procesador": "Intel Core i5", "memoria": "16GB", "disco": "512 GB"},
        {"id": 4, "marca": "Dell Inspiron", "procesador": "Ryzen 5 7000", "memoria": "16GB", "disco": "1 TB"},
        {"id": 5, "marca": "Acer Nitro", "procesador": "Intel Core i7", "memoria": "16GB", "disco": "1 TB"},
        {"id": 6, "marca": "Apple MacBook Air", "procesador": "M2", "memoria": "8GB", "disco": "256 GB"}
    ]
    res.send(laptops)
})

app.put("/laptops/:idParam", (req, res)=>{
    const id = req.params.idParam
    console.log("Id", id)
    res.send(req.body)
})

app.delete("/laptops/:id", (req, res)=>{
    const id = req.params.id
    console.log("Id recuperado: ", id);
    res.status(200).send("Laptop eliminada");
})  


app.listen(PUERTO, ()=>{
    console.log("Servidor listo en el puerto: ", PUERTO)
})