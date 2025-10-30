import express from "express";
import cors from "cors";
import axios from "axios";
import { title } from "process";

const app = express();
const port = 3000;
app.use(cors());
app.use(express.json());

console.log("Practica 2 LEEEEES GOOO");

type Book = {

  _id: string,
  title: string,
  author: string,
  pages: number,
  createdAt: Date,
  updatedAt: Date,
}

let Books: Book[] = [
    {
        _id: crypto.randomUUID(), 
        title: "EL CAPITAN CALZONCILLOS",
        author: "david serrano",
        pages: 275,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        _id: crypto.randomUUID(), 
        title: "ALICIA EN EL PAIS DE LAS MARAVILLAS",
        author: "EICHIRO ODA",
        pages: 1000,
        createdAt: new Date(),
        updatedAt: new Date(),
    }

]

app.get("/", (req, res) => {
    res.send("ESTAS DENTROOOOO");
});

app.listen(port, () => {
    console.log("estás en el puerto: " + port);
});

//crear un nuevo libro
app.post("/api/books", (req, res)=>{

    const newTitles = req.body.title;
    const newAuthor = req.body.author;
    const newPages = req.body.pages;

    const newBook: Book = {
        _id: crypto.randomUUID(),
        title: req.body.title,
        author: req.body.author,
        pages: req.body.pages,
        createdAt: new Date(),
        updatedAt: new Date(),
    }

    if(newTitles && newAuthor && newPages && typeof(newTitles=="string") && typeof(newAuthor== "string") && typeof(newPages=="number")){
        Books.push(newBook);
        res.status(201).json(req.body);
    }else{
        res.status(404).send("Ha habido un error al crear el nuevo libro")
    }

})

//pillar todos los libros
app.get("/api/books", (req,res)=>{
    res.json(Books);
    res.status(200).send("OK");
})

//actualizar un libro
app.put("/api/books/:id", (req, res) => {
    const id = String(req.params.id);
    const index = Books.findIndex((elem) => elem._id === id);

    if (index === -1) {
        return res.status(404).json({ error: "Not found" });
    }

    if(typeof(Books[index].title=="string") && typeof(Books[index].author== "string") /*&& typeof(Books[index].pages=="number")*/){
        const libroActualizado = { ...Books[index], ...req.body };
        Books[index] = libroActualizado;
        res.status(200).send("OK").json(libroActualizado);
    }else{
        res.status(404).send("Ha habido un error al actualizar el libro")
    }

});

//borrar libro
app.delete("/api/books/:id", (req, res)=>{
    Books = Books.filter((elem) => elem._id !== String (req.params.id));
    const idParams = req.params.id;
    const verdaderoId = String (idParams)
    const buscaaa = Books.find((elem)=> elem._id === verdaderoId)
        
        buscaaa ? res.json(buscaaa) : res.status(404).json({
            error: "Not found"
        });

    res.status(200).send("OK").json({
          "message": "Deleted sucessfully"  
    });
})

app.use((req, res) => {
  res.status(404).json({ error: "endpoint not found" });
});

app.listen(3000, ()=> console.log("El API comenzó en el puerto 3000"));