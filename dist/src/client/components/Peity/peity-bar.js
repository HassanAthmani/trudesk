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
function PeityBar(props) {
    const barRef = (0, react_1.useRef)();
    (0, react_1.useEffect)(() => {
        if (barRef.current) {
            (0, jquery_1.default)(barRef.current).peity('bar', {
                height: props.height,
                width: props.width,
                fill: props.fill,
                padding: props.padding
            });
        }
    }, []);
    return (<div>
      <span ref={barRef}>{props.values}</span>
    </div>);
}
exports.default = PeityBar;
PeityBar.propTypes = {
    values: prop_types_1.default.string.isRequired,
    height: prop_types_1.default.number,
    width: prop_types_1.default.number,
    fill: prop_types_1.default.arrayOf(prop_types_1.default.string),
    padding: prop_types_1.default.number
};
PeityBar.defaultProps = {
    height: 28,
    width: 48,
    fill: ['#e74c3c'],
    padding: 0.2
};
