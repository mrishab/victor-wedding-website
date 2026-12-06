const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");

module.exports = {
    entry: "./src/index.js",

    devServer: {
        port: 9000,
        host: "0.0.0.0"
    },

    devtool: "eval-source-map",

    output: {
        path: path.resolve(__dirname, "dist"),
        filename: "bundle.[contenthash].js",
        // Relative so assets resolve correctly when served from a subpath
        // (e.g. https://mrishab.github.io/victor-wedding-website/) as well as
        // from a site root (e.g. Netlify).
        publicPath: "",
        clean: true
    },

    resolve: {
        extensions: [".js", ".json"]
    },

    module: {
        rules: [
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: {
                    loader: "babel-loader",
                    options: {
                        presets: ["@babel/preset-env", "@babel/preset-react"]
                    }
                }
            }, {
                test: /\.css$/,
                use: [MiniCssExtractPlugin.loader, "css-loader"]
            }, {
                test: /\.(webp|ttf|eot|svg|png|jpe?g|gif|ico)$/,
                type: "asset/resource",
                generator: {
                    filename: "[name][ext]"
                }
            }, {
                test: /\.html$/,
                use: ["html-loader"]
            }
        ]
    },

    optimization: {
        minimizer: [
            "...",
            new CssMinimizerPlugin()
        ]
    },

    plugins: [
        new HtmlWebpackPlugin({
            template: path.resolve(__dirname, "public/index.html"),
            filename: "index.html"
        }),

        new MiniCssExtractPlugin({
            filename: "[name].[contenthash].css",
            chunkFilename: "[id].[contenthash].css",
            ignoreOrder: false
        })
    ]
};