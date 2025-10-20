"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const clsx_1 = __importDefault(require("clsx"));
const Slide = ({ children, hidden, id }) => {
    return (<div id={id} className={(0, clsx_1.default)('slide', hidden && 'hide')}>
      {children}
    </div>);
};
Slide.propTypes = {
    children: prop_types_1.default.any,
    hidden: prop_types_1.default.bool,
    id: prop_types_1.default.string
};
Slide.defaultProps = {
    hidden: true
};
exports.default = Slide;
