//imports
import express from "express";
import {fileURLToPath} from "node:url";
import {manipuladorLeads, manipuladorManutencao} from "./manipulador/manipulador.js"

//configurações do servidors
export const app = express();
app.use(express.json());

//coisa nova - fazer o back ver o front

//caminho absoluto da pasta front
const pastaFront = fileURLToPath(new URL("../frontend/", import.meta.url));

//serve arquivos estáticos da pasta frontend, como html, css e js
app.use(express.static(pastaFront));

app.use(express.urlencoded({extended: true}));


//rota
//1 - bem vindo - LP
app.get("/", (req, res) => {
    res.redirect("/pages/landing-page.html");
});

//2 - post do leads
app.post("/inscrever", async(req, res)=>{
    try{
      const lead = await manipuladorLeads(req.body);
      res.status(201).json({mensagem: "Cadastro realizdo com sucesso😉"})
    }
    catch(error){
        //para o cliente 
        res.status(404).json({error: error.message});

        //para o desenvolvedor 
        console.log("erro", error );
    }
});

//2 - Post do formulario de manutenção
app.post("/manutencao", async (req, res) =>{
    try{
        const manutencao = await manipuladorManutencao(req.body);
        res.status(201).json({mensagem: "Entrada de manutenção realizada com sucesso"});
    }
    catch(error){
        res.status(404).json({error: error.message});

        console.log("erro", error);
    }
});

//funções auxiliares
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});