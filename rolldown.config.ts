/// <reference types="@types/bun" />
import { readFileSync } from "node:fs";

import { defineConfig } from "rolldown";
import userscript from "rolldown-plugin-userscript";

import solid from "./solid";

const packageJson = JSON.parse(
	readFileSync(new URL("./package.json", import.meta.url), "utf8"),
);

const BUILD_DATE = new Date();
const IS_PROD = process.env.NODE_ENV === "production";
const GAME = process.env.GAME_NAME ?? "template";

// on April 1st, Baby Oil Rewrite. otherwise, Vape Rewrite.
const REAL_CLIENT_NAME =
	BUILD_DATE.getMonth() === 3 && BUILD_DATE.getDate() === 1
		? "Baby Oil Rewrite"
		: "Vape Rewrite";

const AUTHOR =
	typeof packageJson.author === "string"
		? packageJson.author
		: (packageJson.author?.name ?? "Unspecified");

export default defineConfig({
	input: "src/index.ts",
	platform: "browser",
	moduleTypes: {
		".css": "text",
	},
	plugins: [
		solid(),
		userscript({
			transform(meta: string) {
				return meta
					.replace("process.env.AUTHOR", AUTHOR)
					.replace("process.env.VERSION", packageJson.version)
					.replace("process.env.NAME", REAL_CLIENT_NAME)
					.replace("process.env.GAME", GAME);
			},
			// non-PROD builds only use DCE
			metadataExperiment: IS_PROD ? true : false,
		}),
	],
	transform: {
		typescript: {
			optimizeConstEnums: true,
			optimizeEnums: true,
			removeClassFieldsWithoutInitializer: false,
		} as any,
		decorator: {
			lower: true,
		},
		assumptions: {
			setPublicClassFields: true,
			noDocumentAll: true,
			pureGetters: true,
		},
	},
	output: {
		format: "iife",
		dir: `dist/${GAME}/`,
		entryFileNames: `${GAME}.user.js`,
		minify: IS_PROD ? true : "dce-only",
		sourcemap: "inline",
	},
	optimization: { inlineConst: true, pifeForModuleWrappers: true },
	experimental: {
		attachDebugInfo: IS_PROD ? "none" : "simple",
		lazyBarrel: true,
	},
	tsconfig: "tsconfig.json",
});
