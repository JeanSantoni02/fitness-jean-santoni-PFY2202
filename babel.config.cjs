// Babel solo lo usa Jest (babel-jest) para transformar JSX y módulos ES.
// Vite usa su propia configuración, por lo que este archivo no afecta "npm run dev".
module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    ['@babel/preset-react', { runtime: 'automatic' }]
  ]
};
