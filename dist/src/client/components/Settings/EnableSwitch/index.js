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
 *  Updated:    1/20/19 4:46 PM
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
const lodash_1 = require("lodash");
const clsx_1 = __importDefault(require("clsx"));
class EnableSwitch extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.labelRef = (0, react_1.createRef)();
    }
    onLevelClick(e) {
        e.preventDefault();
        if (this.labelRef.current) {
            this.labelRef.current.click();
        }
    }
    render() {
        const combinedStyle = (0, lodash_1.merge)({ margin: '17px 0 0 0' }, this.props.style);
        return (<div className='md-switch-wrapper md-switch md-green uk-float-right uk-clearfix' style={combinedStyle}>
        <label ref={this.labelRef} htmlFor={this.props.stateName} style={this.props.labelStyle || {}}>
          {this.props.label}
          {this.props.sublabel}
        </label>

        <input type='checkbox' id={this.props.stateName} name={this.props.stateName} onChange={this.props.onChange} checked={this.props.checked} disabled={this.props.disabled}/>
        <span className={(0, clsx_1.default)('lever', this.props.leverClass)} onClick={e => this.onLevelClick(e)}/>
      </div>);
    }
}
EnableSwitch.propTypes = {
    stateName: prop_types_1.default.string.isRequired,
    label: prop_types_1.default.string.isRequired,
    labelStyle: prop_types_1.default.object,
    sublabel: prop_types_1.default.node,
    style: prop_types_1.default.object,
    leverClass: prop_types_1.default.string,
    onChange: prop_types_1.default.func,
    checked: prop_types_1.default.oneOfType([prop_types_1.default.string, prop_types_1.default.bool]),
    disabled: prop_types_1.default.oneOfType([prop_types_1.default.string, prop_types_1.default.bool])
};
exports.default = EnableSwitch;
