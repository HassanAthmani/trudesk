"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importStar(require("react"));
const react_redux_1 = require("react-redux");
const socketEventConsts_1 = require("serverSocket/socketEventConsts");
const helpers_1 = __importDefault(require("lib/helpers"));
const TicketSocketEvents = () => {
    const socket = (0, react_redux_1.useSelector)(state => state.shared.socket);
    const viewdata = (0, react_redux_1.useSelector)(state => state.common.viewdata);
    (0, react_1.useEffect)(() => {
        if (socket) {
            ticketCreated();
        }
        return function cleanup() {
            if (socket)
                socket.removeAllListeners(socketEventConsts_1.TICKETS_CREATED);
        };
    }, [socket, viewdata]);
    const ticketCreated = () => {
        socket.removeAllListeners(socketEventConsts_1.TICKETS_CREATED);
        socket.on(socketEventConsts_1.TICKETS_CREATED, () => {
            if (viewdata) {
                if (viewdata.get('ticketSettings') && viewdata.get('ticketSettings').get('playNewTicketSound'))
                    helpers_1.default.UI.playSound('TICKET_CREATED');
            }
            else {
                helpers_1.default.UI.playSound('TICKET_CREATED');
            }
        });
    };
    return <div />;
};
exports.default = TicketSocketEvents;
