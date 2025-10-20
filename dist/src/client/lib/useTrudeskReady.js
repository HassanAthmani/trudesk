"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = require("react");
const jquery_1 = __importDefault(require("jquery"));
function useTrudeskReady(callback) {
    (0, react_1.useEffect)(() => {
        (0, jquery_1.default)(window).on('trudesk:ready', () => {
            if (typeof callback === 'function')
                return callback();
        });
    }, []);
}
exports.default = useTrudeskReady;
