import { NextFederationPlugin } from '@module-federation/nextjs-mf';

const nextConfig = {
  reactStrictMode: true,
  webpack(config) {
    config.plugins.push(
      // Plugin responsável por configurar o container e consumir os micro frontends
      new NextFederationPlugin({
        name: 'container',
        filename: 'static/chunks/remoteEntry.js', // 🔥 OBRIGATÓRIO
        remotes: {
          cardapio: 'cardapio@http://localhost:3001/_next/static/chunks/remoteEntry.js',
          pedido: 'pedido@http://localhost:3002/_next/static/chunks/remoteEntry.js',
        },
        exposes: {},
        shared: {},
      })
    );

    return config;
  },
};

export default nextConfig;
