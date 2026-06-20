module.exports = {
  extends: ['expo', 'prettier'],
  plugins: ['prettier'],
  env: {
    node: true,
    browser: true,
  },
  rules: {
    'prettier/prettier': 'warn',
  },
};
