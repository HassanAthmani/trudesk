"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
class Spacer extends react_1.default.Component {
    render() {
        return (<div style={{ display: 'block', marginTop: this.props.top, marginBottom: this.props.bottom }}>
        {this.props.showBorder && <hr style={{ display: 'block', margin: 0, height: this.props.borderSize }}/>}
      </div>);
    }
}
Spacer.propTypes = {
    top: prop_types_1.default.number,
    bottom: prop_types_1.default.number,
    showBorder: prop_types_1.default.bool,
    // borderColor: PropTypes.string,
    borderSize: prop_types_1.default.number
};
Spacer.defaultProps = {
    top: 15,
    bottom: 15,
    showBorder: false,
    borderSize: 2
};
exports.default = Spacer;
