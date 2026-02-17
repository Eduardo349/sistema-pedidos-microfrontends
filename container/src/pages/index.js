import dynamic from 'next/dynamic';

// Importa dinamicamente o micro Cardápio via Module Federation
const Cardapio = dynamic(() => import('cardapio/Cardapio'), { ssr: false });

// Importa dinamicamente o micro Pedido via Module Federation
const Pedido = dynamic(() => import('pedido/Pedido'), { ssr: false });// Desativa rederização no servidor

export default function Home() {
  return (
    <div>
      <h1>Sistema de Pedido</h1>
      <Cardapio />
      <Pedido />
    </div>
  );
}