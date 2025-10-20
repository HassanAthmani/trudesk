"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useSocket = void 0;
const react_redux_1 = require("react-redux");
const react_singleton_hook_1 = require("react-singleton-hook");
const initSocket = null;
exports.useSocket = (0, react_singleton_hook_1.singletonHook)(initSocket, () => {
    const socketInitialized = (0, react_redux_1.useSelector)(state => state.shared.socketInitialized);
    const socket = (0, react_redux_1.useSelector)(state => state.shared.socket);
    if (!socketInitialized)
        return initSocket;
    return socket;
});
