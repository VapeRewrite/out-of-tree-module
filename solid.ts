/**
 * Rolldown plugin for SolidJS using the OXC-based compiler.
 * @module
 */

import type { TransformOptions } from "@solidjs/compiler";
import type { Plugin } from "rolldown";

export default function solidOxc(solid: TransformOptions = {}): Plugin {
	let compiler: typeof import("@solidjs/compiler") | null = null;

	return {
		name: "rolldown-plugin-solid-oxc",

		buildStart: {
			order: "post",
			async handler() {
				try {
					compiler = await import("@solidjs/compiler");
				} catch (e) {
					this.error(`Failed to load SolidJS compiler: ${e}`);
				}
			},
		},

		transform: {
			filter: {
				moduleType: ["jsx", "tsx"],
			},
			async handler(code: string, id: string) {
				const fileId = id.split("?", 1)[0];

				if (!compiler) this.error("solid-jsx-oxc module not loaded");

				try {
					const result = await compiler!.transformAsync(code, {
						...solid,
						filename: fileId,
						sourceMap: false,
					});

					return {
						code: result.code,
						map: result.map ? JSON.parse(result.map) : null,
					};
				} catch (e: unknown) {
					const message = e instanceof Error ? e.message : String(e);
					this.error(`Failed to transform ${id}: ${message}`);
				}
			},
		},
	};
}
