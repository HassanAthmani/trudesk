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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_router_dom_1 = require("react-router-dom");
class SubmenuItem extends react_1.default.Component {
    render() {
        return (<div>
        {this.props.hasSeperator && <hr />}
        <li className={this.props.active ? ' active ' : ''}>
          <react_router_dom_1.Link to={this.props.href}>
            <i className='material-icons fa-sub-icon'>{this.props.icon}</i>
            {this.props.text}
          </react_router_dom_1.Link>
        </li>
      </div>);
    }
}
SubmenuItem.propTypes = {
    href: prop_types_1.default.string.isRequired,
    text: prop_types_1.default.string.isRequired,
    icon: prop_types_1.default.string.isRequired,
    hasSeperator: prop_types_1.default.bool,
    active: prop_types_1.default.bool
};
exports.default = SubmenuItem;
