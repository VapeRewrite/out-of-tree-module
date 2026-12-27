import "@vape-rewrite/core/meta.js?userscript-metadata";
import "@vape-rewrite/core/types/vm.d.ts";
import "./meta.js?userscript-metadata";

import "./ModuleManager";
import "./Bus";
import "./utils/refs/game";

import { hideExposed, hideStack } from "@vape-rewrite/core";
import { initApp } from "@vape-rewrite/ui";
import { showNotification } from "@vape-rewrite/ui-api";

import "./hooks/init";

hideStack();
hideExposed();

initApp();
showNotification("Template", "Out-of-tree game module loaded", "info", 2000);
