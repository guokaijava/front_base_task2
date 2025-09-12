import type { NextConfig } from "next";

import type { ArcoDesignPluginOptions} from "@arco-plugins/webpack-react";
import ArcoWebpackPlugin from "@arco-plugins/webpack-react";
const ArcoOptions: Partial<ArcoDesignPluginOptions> = {
  include: ['app'],
  removeFontFace: true,
  modifyVars:{
    prefix: 'gk'
  }
}

const nextConfig: NextConfig = {
  transpilePackages:[
    '@arco-design/web-reacts'
  ],
  webpack: (config) => {
    config.module.rules.push({
            test: /\.css$/,
            use: [{loader: 'css-loader'}]
        });
        config.module.rules.push({
            test: /\.less$/,
            use: [
                {loader: 'style-loader'},
                {loader: 'css-loader'},
                // 下面两个顺序要注意
                {loader: "postcss-loader"},
                {loader: 'less-loader', options: {lessOptions: {modifyVars: {}}}}
            ]
        })
        config.plugins.push(new ArcoWebpackPlugin(ArcoOptions));
        console.log(config)
    return config;    
  }
};

export default nextConfig;
