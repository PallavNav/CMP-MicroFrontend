const path = require("path");
  const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;
const deps = require('./package.json').dependencies;

module.exports = {
    entry: "./src/index.ts",
    resolve: {
        // File getting supported by our application
        extensions: [".js", ".jsx", ".tsx", ".ts"]
    },
    mode: 'development',
    devServer: {
        port: 5001,
        open: true,
        historyApiFallback: true
    },
    plugins:[
        new ModuleFederationPlugin(
            {
              name: 'CMP',
              filename:
                'remoteEntry.js',
              exposes: {
                './CMPMicroFrontEndIndex': './src/index',
              },
              shared: {
                ...deps,
                react: { singleton: true, eager: true, requiredVersion: deps.react },
                'react-dom': {
                  singleton: true,
                  eager: true,
                  requiredVersion: deps['react-dom'],
                },
              },
            }
          ),
        new HtmlWebpackPlugin({
            template:
                './public/index.html'
        }),
    ],
    module: {
        rules:[
            {
                test: /\.jsx?$/,
                exclude: /node_modules/,
                loader: "babel-loader",
                options: {
                  presets: ["@babel/preset-env", "@babel/preset-react"]
                } 
              },
              {
                test: /\.tsx?$/,
                use: 'ts-loader',
                exclude: /node_modules/,
              },
              {
                test: /\.scss$/,
                use: [
                    "style-loader", // 3. Inject styles into DOM
                    "css-loader", // 2. Turns css into commonjs
                    "sass-loader", // 1. Turns sass into css
                ],
            },
            {
              test: /\.css$/i,                                                                                                                                                             
              use: ["style-loader", "css-loader", "sass-loader"],                                                                                                                          
            },
        ]
    }
};