/**
 * ESLint flat config (ESLint 10).
 *
 * Reproduces the rule set the project used in `.eslintrc.json`
 * (eslint:recommended + @typescript-eslint/recommended + prettier) on top of
 * the flat-config format required by ESLint 9/10.
 */
const js = require('@eslint/js');
const tsPlugin = require('@typescript-eslint/eslint-plugin');
const tsParser = require('@typescript-eslint/parser');
const prettier = require('eslint-plugin-prettier');
const prettierConfig = require('eslint-config-prettier');
const globals = require('globals');

module.exports = [
	{
		ignores: [
			'.wt/**',
			'.scratch/**',
			'node_modules/**',
			'vendor/**',
			'dist/**',
			'build/**',
			'coverage/**',
			'playwright-report/**',
		],
	},
	js.configs.recommended,
	{
		languageOptions: {
			ecmaVersion: 2022,
			sourceType: 'module',
			globals: {
				...globals.browser,
				...globals.node,
			},
		},
		plugins: {
			'@typescript-eslint': tsPlugin,
		},
		rules: {
			'no-console': 'off',
		},
	},
	{
		files: ['**/*.{ts,tsx}'],
		languageOptions: {
			parser: tsParser,
		},
		rules: {
			...tsPlugin.configs.recommended.rules,
		},
	},
	{
		files: [
			'tests/**/*.{js,jsx,ts,tsx}',
			'**/*.test.{js,jsx,ts,tsx}',
			'**/*.spec.{js,jsx,ts,tsx}',
		],
		languageOptions: {
			globals: {
				...globals.jest,
			},
		},
	},
	// Prettier last so its formatting-conflict disables always win.
	{
		plugins: {
			prettier,
		},
		rules: {
			...prettierConfig.rules,
			'prettier/prettier': 'error',
		},
	},
];
