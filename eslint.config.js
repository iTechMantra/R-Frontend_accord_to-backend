// eslint.config.js
import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  // ✅ Ignore build output
  globalIgnores(['dist']),

  {
    files: ['**/*.{js,jsx}'], // Apply to JS/JSX files
    extends: [
      js.configs.recommended,                  // Base JS rules
      reactHooks.configs['recommended-latest'],// React Hooks rules
      reactRefresh.configs.vite,               // Vite-specific React rules
    ],

    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser, // Browser environment globals (window, document, etc.)
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },

    rules: {
      // ❗ Prevent unused variables but allow uppercase constants
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],

      // Optional: Turn off React display name requirement (common in Vite apps)
      'react/display-name': 'off',

      // Optional: Stricter hook rules (already included by recommended-latest, but explicitly stated)
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
    },
  },
]);
