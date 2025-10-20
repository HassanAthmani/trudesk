"use strict";
/*
 *       .                             .o8                     oooo
 *    .o8                             "888                     `888
 *  .o888oo oooo d8b oooo  oooo   .oooo888   .ooooo.   .oooo.o  888  oooo
 *    888   `888""8P `888  `888  d88' `888  d88' `88b d88(  "8  888 .8P'
 *    888    888      888   888  888   888  888ooo888 `"Y88b.   888888.
 *    888 .  888      888   888  888   888  888    .o o.  )88b  888 `88b.
 *    "888" d888b     `V88V"V8P' `Y8bod88P" `Y8bod8P' 8""888P' o888o o888o
 *  ========================================================================
 *  Author:     Chris Brame
 *  Updated:    2/7/19 7:06 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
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
const clsx_1 = __importDefault(require("clsx"));
const jquery_1 = __importDefault(require("jquery"));
class SpinLoader extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.spinnerRef = (0, react_1.createRef)();
    }
    componentDidUpdate(prevProps, prevState, snapshot) {
        if (this.spinnerRef.current && this.props.animate) {
            const $spinnerRef = (0, jquery_1.default)(this.spinnerRef.current);
            // Becoming Active
            if (!prevProps.active && this.props.active) {
                $spinnerRef.css({ opacity: 1 }).show();
            }
            // Becoming Inactive
            if (prevProps.active && !this.props.active) {
                $spinnerRef.animate({ opacity: 0 }, this.props.animateDelay, () => {
                    $spinnerRef.hide();
                });
            }
        }
    }
    render() {
        let style = this.props.style;
        if (this.props.fullScreen === true) {
            const fullScreen = {
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                height: '100vh',
                width: '100vw',
                zIndex: 9999999
            };
            style = { ...style, ...fullScreen };
        }
        return (<div ref={this.spinnerRef} className={(0, clsx_1.default)('card-spinner', this.props.extraClass, !this.props.active && !this.props.animate && 'hide')} style={style}>
        <div className='spinner' style={this.props.spinnerStyle}/>
      </div>);
    }
}
SpinLoader.propTypes = {
    active: prop_types_1.default.bool,
    extraClass: prop_types_1.default.string,
    style: prop_types_1.default.object,
    spinnerStyle: prop_types_1.default.object,
    animate: prop_types_1.default.bool,
    animateDelay: prop_types_1.default.number,
    fullScreen: prop_types_1.default.bool
};
SpinLoader.defaultProps = {
    animate: false,
    animateDelay: 700,
    fullScreen: false
};
exports.default = SpinLoader;
