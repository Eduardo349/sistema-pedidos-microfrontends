import React, { useEffect, useState } from "react";


// Estado que armazena os itens adicionados ao pedido 
const Pedido = () => {
  const [itens, setItens] = useState([]);

//Executa o evnto disparado pelo micro Cardápio
  useEffect(() => {
    const handler = (event) => {
    // Atualiza o estado adicionando onovo prato recebido 
      setItens((prev) => [...prev, event.detail]);
    };

    window.addEventListener("adicionar-pedido", handler);

// Remove o listener quando o componente é desmontado
    return () => {
      window.removeEventListener("adicionar-pedido", handler);
    };
  }, []);

  return (
    <div>
      <h2>Pedido</h2>
      {itens.map((item, index) => (
        <div key={index}>
          {item.nome}
        </div>
      ))}
    </div>
  );
};

export default Pedido;