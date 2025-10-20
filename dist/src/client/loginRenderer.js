"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_dom_1 = __importDefault(require("react-dom"));
const react_1 = __importDefault(require("react"));
const Login_1 = __importDefault(require("containers/Login"));
const react_redux_1 = require("react-redux");
function init() {
    if (document.getElementById('login-container')) {
        const aur = document.getElementById('login-container').getAttribute('data-aur');
        const me = document.getElementById('login-container').getAttribute('data-me');
        react_dom_1.default.render(<Login_1.default aur={aur} me={me}/>, document.getElementById('login-container'));
    }
}
exports.default = init;
init();
