module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true,
    },
  },
  globals: {
    React: 'readonly',
    JSX: 'readonly',
  },
  rules: {
    'no-unused-vars': 'off', // Disable for TypeScript
    'no-undef': 'off', // Disable for TypeScript
  },
}