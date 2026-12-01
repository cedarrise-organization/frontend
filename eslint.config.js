import { zayne } from "@zayne-labs/eslint-config";

export default zayne(
	{
		ignores: [".next/**", "eslint.config.js", "next-env.d.ts"],
		react: {
			overrides: {
				"react/immutability": "off",
			},
		},
		tailwindcssBetter: true,
		tanstack: true,
		typescript: true,
	},
	{
		rules: {
			// == `Iterator#toArray()` needs newer browsers than spreading does
			"unicorn/prefer-iterator-to-array": "off",
		},
	}
);
