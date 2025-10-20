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
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const socketEventConsts_1 = require("serverSocket/socketEventConsts");
const common_1 = require("actions/common");
const ChatWindow_1 = __importDefault(require("containers/Global/ChatWindow"));
function ChatDock(props) {
    const sessionUser = (0, react_redux_1.useSelector)(state => state.shared.sessionUser);
    const socket = (0, react_redux_1.useSelector)(state => state.shared.socket);
    const dispatch = (0, react_redux_1.useDispatch)();
    const [openChatWindows, setOpenChatWindows] = (0, react_1.useState)([]);
    (0, react_1.useEffect)(() => {
        if (socket) {
            socket.off(socketEventConsts_1.MESSAGES_UI_SPAWN_CHAT_WINDOW, onSpawnChatWindow);
            socket.on(socketEventConsts_1.MESSAGES_UI_SPAWN_CHAT_WINDOW, onSpawnChatWindow);
        }
        return function cleanup() {
            if (socket)
                socket.off(socketEventConsts_1.MESSAGES_UI_SPAWN_CHAT_WINDOW, onSpawnChatWindow);
        };
    }, [socket]);
    (0, react_1.useEffect)(() => {
        setOpenChatWindows((sessionUser && sessionUser.preferences && sessionUser.preferences.openChatWindows) || []);
    }, [sessionUser]);
    (0, react_1.useEffect)(() => { }, [openChatWindows]);
    const onSpawnChatWindow = data => {
        dispatch((0, common_1.setSessionUser)());
    };
    return (<div className='chat-dock'>
      <div className='chat-box-wrapper clearfix'>
        {openChatWindows.map(convoId => {
            return <ChatWindow_1.default key={convoId} conversationId={convoId}/>;
        })}
      </div>
    </div>);
}
exports.default = ChatDock;
ChatDock.propTypes = {};
