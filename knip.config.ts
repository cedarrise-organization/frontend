import { zayne } from "@zayne-labs/knip-config";

export default zayne({
	extend: {
		entry: ["tailwind.css!"],

		ignoreExportsUsedInFile: true,

		// == Vendored UI primitives keep their full compound-part surface, used or not
		ignoreIssues: {
			"app/**/-components/withProtection*.tsx": ["files"],
			"app/**/admin/dashboard/-components/**": ["exports", "types"],
			"assets/**": ["exports", "files"],
			"components/animated/**": ["exports", "types", "files"],
			"components/common/**": ["files"],
			"components/icons/index.ts": ["exports"],
			"components/ui/**": ["exports", "types", "files"],
			"lib/api/callBackendApi/apiSchema/apiSchema.ts": ["types"],
			"lib/api/callBackendApi/plugins/utils/session.ts": ["exports"],
			"lib/hooks/**": ["files"],
			"lib/react-query/mutationOptions.ts": ["types"],
			"lib/react-query/queryOptions.ts": ["exports", "types"],
		},

		project: ["**/*.{js,cjs,mjs,jsx,ts,cts,mts,tsx,css}!", "!.next/**"],
	},
});
