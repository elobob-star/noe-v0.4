"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GLM5Planner = void 0;
const types_1 = require("./types");
class GLM5Planner {
    /**
     * Mock implementation of a GLM-5 API call that builds a task tree.
     */
    async buildTree(userPrompt) {
        const rootNode = {
            id: "root",
            name: "Root Goal",
            prompt: userPrompt,
            workerType: "glm5",
            parallel: false,
            children: ["leaf_1", "leaf_2"],
            depth: 0
        };
        const leaf1 = {
            id: "leaf_1",
            name: "Subtask 1",
            prompt: "Process first half of " + userPrompt,
            workerType: "chatjimmy",
            parallel: true,
            children: [],
            depth: 1
        };
        const leaf2 = {
            id: "leaf_2",
            name: "Subtask 2",
            prompt: "Process second half of " + userPrompt,
            workerType: "chatjimmy",
            parallel: true,
            children: [],
            depth: 1
        };
        return {
            rootId: "root",
            nodes: {
                "root": rootNode,
                "leaf_1": leaf1,
                "leaf_2": leaf2
            }
        };
    }
}
exports.GLM5Planner = GLM5Planner;
//# sourceMappingURL=planner.js.map