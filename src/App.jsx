import React from "react";
import Header from "./components/Header";
import Card from "./components/Card";
import Footer from "./components/Footer";

import "./App.css";

import minhaImagem from "./assets/1e5b4b1f6b1e5922ef16835b2aa76556.jpg";
import imagem2 from "./assets/xhnujxaucp7a1.jpg";

function App() {
  return (
    <div className="app">
      <Header />

      <main className="main-content">
       
        <Card
          imagem={minhaImagem}
          titulo="100% Jesus"
          descricao="!!!!!!!!!!!!"
        />

    
        <Card
          imagem={imagem2}
          titulo="Errei fui mlk"
          descricao="!!!!!!!!!!!!"
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
  