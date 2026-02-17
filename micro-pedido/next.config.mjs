import { NextFederationPlugin } from '@module-federation/nextjs-mf';

const nextConfig = {
  reactStrictMode: true,
  webpack(config, options) {
    config.plugins.push(
      // Plugin resonsável por expor o componente via Modules Federation
      new NextFederationPlugin({
        name: 'pedido',
        filename: 'static/chunks/remoteEntry.js',
        exposes: {
          './Pedido': './src/components/Pedido',
        },
        shared: {},
      })
    );

    return config;
  },
};

export default nextConfig;
