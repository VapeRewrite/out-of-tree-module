import { createProxy } from "@vape-rewrite/core";

import THREE from "@/utils/refs/three";

import { ready } from "./gameHook";

let origGetDelta: () => number;
let origProto: typeof THREE.currentClock;
let lastDelta = 0;

ready.then(() => {
	origProto = THREE.Clock.prototype;
	origGetDelta = origProto.getDelta;
	origProto.getDelta = createProxy(origGetDelta, {
		apply(target, thisArg, argArray: []) {
			const result = Reflect.apply(target, thisArg, argArray);
			lastDelta = result;
			return result;
		},
	});
});

export default {
	get d() {
		return lastDelta;
	},
};
