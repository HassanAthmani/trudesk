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
const jquery_1 = __importDefault(require("jquery"));
require("peity");
const prop_types_1 = __importDefault(require("prop-types"));
function PeityPie({ type, height, width, fill, value }) {
    const pieRef = (0, react_1.useRef)();
    (0, react_1.useEffect)(() => {
        if (pieRef.current) {
            const $pieRef = (0, jquery_1.default)(pieRef.current);
            $pieRef.peity(type, {
                height,
                width,
                fill
            });
        }
    }, [pieRef.current]);
    (0, react_1.useEffect)(() => {
        if (pieRef.current) {
            const $pieRef = (0, jquery_1.default)(pieRef.current);
            $pieRef.text(value).change();
        }
    }, [value]);
    return (<div>
      <span ref={pieRef}>{value}</span>
    </div>);
}
exports.default = PeityPie;
PeityPie.propTypes = {
    type: prop_types_1.default.string,
    value: prop_types_1.default.string.isRequired,
    height: prop_types_1.default.number,
    width: prop_types_1.default.number,
    fill: prop_types_1.default.arrayOf(prop_types_1.default.string)
};
PeityPie.defaultProps = {
    type: 'pie',
    height: 24,
    width: 24,
    fill: ['#29b955', '#ccc']
};
