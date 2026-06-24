//Exportações
const express = require("express")
const cors = require("cors")
const mysql = require("mysql2/promise")
//Instancia/gera a aplicação do servidor express na constante app
const app = express()


//Aplica o middleware do CORS para evitar erros de segurança nos chamados de API
app.use(cors())

//Configura o express para ler e compreendeer requisições no formato JSON
app.use(express.json())

//Conexão como o banco de dados
const banco = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "root",
    database: "projetocards"
})

//Rota Get
app.get("/api/cards", async(req, res)=>{
    try{
        //Roda a query SQL na tabela e usa a desestruturação para guardar as linhas retornadas
        const[linhas]=await banco.query("Select * from cards")

        //Devolve o resultado da query em formato de json
        return res.status(200).json(linhas)
    }
    catch(erro){
        //Caso ocorra falha na consulta ou o banco esteja desligado
        console.erro("erro no banco de dados", erro)

        return res.status(500).json({menssage:"erro ao consultar a tabela de cards no banco."})
    }

})

    const porta = 3000
    app.listen(porta, ()=>{
        console.log(`Servidor rodando e conectado na porta ${porta}`)
    })
