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
 *  Updated:    4/3/19 1:23 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
class TableRow extends react_1.default.Component {
    render() {
        const { clickable } = this.props;
        const clickableStyle = { cursor: 'pointer' };
        let style = this.props.style;
        if (clickable) {
            style = this.props.style ? Object.assign(this.props.style, clickableStyle) : clickableStyle;
        }
        else {
            style = this.props.style ? Object.assign(this.props.style, { cursor: 'default' }) : { cursor: 'default' };
        }
        return (<tr className={this.props.className} style={style} onClick={this.props.onClick}>
        {this.props.children}
      </tr>);
    }
}
TableRow.propTypes = {
    clickable: prop_types_1.default.bool,
    onClick: prop_types_1.default.func,
    style: prop_types_1.default.object,
    className: prop_types_1.default.any,
    children: prop_types_1.default.oneOfType([prop_types_1.default.arrayOf(prop_types_1.default.node), prop_types_1.default.node]).isRequired
};
TableRow.defaultProps = {
    clickable: false
};
exports.default = TableRow;
