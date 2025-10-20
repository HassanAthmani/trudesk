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
 *  Updated:    2/10/19 2:41 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
class Dropdown extends react_1.default.Component {
    render() {
        const { small, width, children, extraClass } = this.props;
        const className = (small ? ' uk-dropdown-small ' : ' ') + (extraClass || '');
        return (<div className={'nopadding-left nopadding-right uk-dropdown uk-margin-top-remove' + className} style={{ width: width, minWidth: width }}>
        <ul className='uk-nav uk-topbar nomargin'>{children}</ul>
      </div>);
    }
}
Dropdown.propTypes = {
    small: prop_types_1.default.bool,
    width: prop_types_1.default.oneOfType([prop_types_1.default.number, prop_types_1.default.string]),
    extraClass: prop_types_1.default.string,
    children: prop_types_1.default.oneOfType([prop_types_1.default.arrayOf(prop_types_1.default.node), prop_types_1.default.node]).isRequired
};
Dropdown.defaultProps = {
    width: 150
};
exports.default = Dropdown;
