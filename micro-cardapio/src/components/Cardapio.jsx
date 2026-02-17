import React from "react";

// Lista de pratos disponíveis no cardápio
const pratos = [
  { id: 1, nome: "Hambúrguer", descricao: "Pão, carne e queijo" },
  { id: 2, nome: "Pizza", descricao: "Mussarela e tomate" },
  { id: 3, nome: "Sushi", descricao: "Peixe fresco e arroz" }
];

// Componente principais do micro Cardápio
const Cardapio = () => {
  const adicionarPedido = (prato) => {
    window.dispatchEvent(
      new CustomEvent("adicionar-pedido", { detail: prato })
    );
  };


//Dispara um evento global para comunicar com o micro Pedido
  return (
    <div>
      <h2>Cardápio</h2>
      {pratos.map((prato) => (
        <div key={prato.id}>
          <h3>{prato.nome}</h3>
          <p>{prato.descricao}</p>
          <button onClick={() => adicionarPedido(prato)}>
            Adicionar ao pedido
          </button>
        </div>
      ))}
    </div>
  );
};

export default Cardapio;