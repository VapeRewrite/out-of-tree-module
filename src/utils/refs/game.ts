import { expose } from "@vape-rewrite/core";

import { handle } from "@/hooks/gameHook";
import type { GameHandle } from "../types";

const gameRefs = {
	get game(): GameHandle | undefined {
		return handle;
	},
	get script() {
		return gameRefs.game?.script;
	},
};

export default gameRefs;

expose("Refs", () => gameRefs);
