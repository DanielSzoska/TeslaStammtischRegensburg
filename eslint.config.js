import js from "@eslint/js"
import tsPlugin from "@typescript-eslint/eslint-plugin"
import reactHooks from "eslint-plugin-react-hooks"
import reactRefresh from "eslint-plugin-react-refresh"
import globals from "globals"


export default [
	js.configs.recommended,
	...tsPlugin.configs["flat/recommended"],
	reactHooks.configs.flat.recommended,
	{
		files: [ "src/**/*.{ts,tsx}" ],
		languageOptions: {
			ecmaVersion: "latest",
			sourceType: "module",
			globals: globals.browser
		},
		plugins: {
			"react-refresh": reactRefresh
		},
		rules: {
			"react-refresh/only-export-components": "off",
			"@typescript-eslint/ban-ts-comment": "off",
			"@typescript-eslint/no-unused-vars": "off",
			"@typescript-eslint/no-explicit-any": "off",
			"@typescript-eslint/no-inferrable-types": "off",
			"no-restricted-imports": [
				"error",
				{
					patterns: [ "@mui/*/*/*" ]
				}
			]
		}
	}
]
