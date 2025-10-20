"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const react_redux_1 = require("react-redux");
const react_idle_timer_1 = require("react-idle-timer");
const socketEventConsts_1 = require("serverSocket/socketEventConsts");
const UserIdleTimer = () => {
    const socket = (0, react_redux_1.useSelector)(state => state.shared.socket);
    const onIdle = () => {
        if (socket) {
            socket.emit(socketEventConsts_1.UI_ONLINE_STATUS_SET, { state: 'idle' });
        }
    };
    const onActive = () => {
        if (socket) {
            socket.emit(socketEventConsts_1.UI_ONLINE_STATUS_SET, { state: 'active' });
        }
    };
    // React Idle Timer
    (0, react_idle_timer_1.useIdleTimer)({ timeout: 5 * 60 * 1000, onIdle, onActive });
    return <div />;
};
exports.default = UserIdleTimer;
