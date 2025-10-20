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
const jquery_1 = __importDefault(require("jquery"));
require("qrcode");
class QRCode extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.qrcodeDiv = (0, react_1.createRef)();
    }
    componentDidMount() {
        if (this.qrcodeDiv.current) {
            const $div = (0, jquery_1.default)(this.qrcodeDiv.current);
            $div.qrcode({ width: this.props.size, height: this.props.size, text: this.props.code });
        }
    }
    render() {
        let css = {};
        if (this.props.css)
            css = this.props.css;
        return (<div style={css}>
        <div ref={this.qrcodeDiv}></div>
      </div>);
    }
}
QRCode.propTypes = {
    code: prop_types_1.default.string.isRequired,
    size: prop_types_1.default.number,
    css: prop_types_1.default.object
};
QRCode.defaultProps = {
    size: 240
};
exports.default = QRCode;
