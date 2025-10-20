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
const helpers_1 = __importDefault(require("lib/helpers"));
const react_router_dom_1 = require("react-router-dom");
// import './style.sass';
class NavButton extends react_1.Component {
    constructor(props) {
        super(props);
    }
    componentDidUpdate() {
        helpers_1.default.UI.bindAccordion();
        helpers_1.default.UI.tetherUpdate();
    }
    renderAnchorLink() {
        return (<react_router_dom_1.Link to={this.props.href} className={this.props.class} target={this.props.target || ''}>
        <i className='material-icons'>{this.props.icon}</i>
        {this.props.text}
      </react_router_dom_1.Link>);
    }
    render() {
        if (this.props.hasSubmenu) {
            return (<li className={'hasSubMenu' + (this.props.active ? ' active' : '')} data-nav-id={this.props.subMenuTarget} data-nav-accordion data-nav-accordion-target={'side-nav-accordion-' + this.props.subMenuTarget}>
          {this.renderAnchorLink()}
          {this.props.children}
        </li>);
        }
        else {
            return (<li className={this.props.active ? ' active ' : ''}>
          {this.renderAnchorLink()}
          {this.props.children}
        </li>);
        }
    }
}
NavButton.propTypes = {
    href: prop_types_1.default.string.isRequired,
    icon: prop_types_1.default.string.isRequired,
    text: prop_types_1.default.string.isRequired,
    class: prop_types_1.default.string,
    hasSubmenu: prop_types_1.default.bool,
    subMenuTarget: prop_types_1.default.string,
    active: prop_types_1.default.bool,
    target: prop_types_1.default.string,
    children: prop_types_1.default.node
};
exports.default = NavButton;
