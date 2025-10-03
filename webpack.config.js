const path = require('path');

module.exports = {
    module: {
        rules: [
            {
                test: /\.js$/,
                enforce: 'pre',
                exclude: [path.resolve(__dirname, 'node_modules/html2pdf.js')],
                use: ['source-map-loader'],
            },
        ],
        resolve: {
            alias: {
                '@': path.resolve(__dirname, 'src'),
            },
            extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
        },
    },
    devServer: {
        allowedHosts: 'all',
        hot: true, 
        port: 3000, 
        host: 'localhost',
    },
};
