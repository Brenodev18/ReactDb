//Importa a biblioteca React e o Hook useState para gerenciar os dados na tela
import React, { useState } from "react";

//Importa o arquivo de estilos App.css
import "./App.css";

//Cria o componente funcional Card que recebe as variaveis desestruturadas
function Card({ titulo, descricao, categoria, imagem }) {
  return (
    <div className="card-item">

      {/*insere a imagem capturando o link*/}
      <img src={imagem} alt={titulo} className="card-imagem" />

      {/*Cria o bloco que segura as informações de texto*/}
      <div className="card-conteudo">
      {/*insere o texto categoria dentro da etiqueta estilizada*/}
        <span className="categoria-badge"> {categoria} </span>
      {/*Renderiza o titulo*/}
        <h3>{titulo}</h3>
        {/*Renderiza a descricao*/}
        <p>{descricao}</p>
      </div>
    </div>
  )

}

//Define o componente principal que sera exportado e exibido no navegador
export default function App() {

  {/*Cria uma lista de objetos na memoria*/}
  const listaInicialDeCards = [
    {
      id: 1,
      titulo: "Estudar HTML",
      descricao: "aprender as tags basicas e estruturas de uma pagina web.",
      categoria: "Front-end",
      imagem: "/img/imagem1.jpeg",
    },

    {
      id: 2,
      titulo: "Estudar Arrays",
      descricao: "Praticar métodos de arrays e javaScript como map e filter.",
      categoria: "Logica",
      imagem: "/img/imagem2.jpeg",
    },

    {
      id: 3,
      titulo: "Criar tabelas",
      descricao: "entender comandos basicos de SQL como CREATE e INSERT",
      categoria: "Banco de dados",
      imagem: "/img/imagem3.jpeg",
    },

    {
      id: 4,
      titulo: "Criar grids",
      descricao: "Compreender o conceito de uma grid",
      categoria: "gridBox",
      imagem: "/img/imagem4.webp",
    },
    {
      id: 5,
      titulo: "Estilizar um site",
      descricao: "Entender a importancia do CSS em uma pagina",
      categoria: "CSS",
      imagem: "/img/imagem5.webp",
    },
    {
      id: 6,
      titulo: "Como funciona o CRUD",
      descricao: "Fazendo o create, Read, Update e Delete ",
      categoria: "CRUD",
      imagem: "/img/imagem6.webp",
    },
    {
      id: 7,
      titulo: "Criando Portifolio",
      descricao: "O que mais chama atenção em um portifolio",
      categoria: "Portifolio",
      imagem: "/img/imagem7.jpg",
    },
    {
      id: 8,
      titulo: "Criar uma Single_page",
      descricao: "Para que serve uma Sigle_page",
      categoria: "Single-Page",
      imagem: "/img/imagem8.webp",
    },
    {
      id: 9,
      titulo: "Back-end",
      descricao: "O motor de um site, entenda sua importancia ",
      categoria: "Back-end",
      imagem: "/img/imagem9.webp",
    },
  ]

  const [cards, setCards] = useState(listaInicialDeCards);

  return (
    <div className="container-pagina">

      <header className="cabecalho">
        <h1>Meus cards(sem banco de Dados)</h1>
        <p>Exemplo simples com dados guardados no propio codigo</p>
      </header>

      {/*Abre o bloco principal onde a lista de cards sera exibida e organizada*/}
      <main className="grid-cards">

        {/*Usa a função map para percorrer cada item da lista e transforma-lo em  uma tag*/}
        {cards.map((item) =>
          <Card
            key={item.id}
            titulo={item.titulo}
            descricao={item.descricao}
            categoria={item.categoria}
            imagem={item.imagem}
          />
        )}

      </main>

      <footer>
      <p>&copy; 2026 Atividade React-Breno. Todos os direitos reservados.</p>
    </footer>

    </div>

    
  )
}