import type { Cancelable } from "@vape-rewrite/core";

export default interface ClientEvents {
	/** note: cancelling means the RAF loop doesn't run */
	preTick: Cancelable;
	postTick: void;
}
