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
 *  Updated:    2/5/19 1:26 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
class Grid extends react_1.default.Component {
    render() {
        return (<div className={'uk-grid uk-clearfix' +
                (this.props.gutterSize ? ' uk-grid-' + this.props.gutterSize : '') +
                (this.props.collapse ? ' uk-grid-collapse' : '') +
                (this.props.extraClass ? ' ' + this.props.extraClass : '')} style={this.props.style}>
        {this.props.children}
      </div>);
    }
}
Grid.propTypes = {
    extraClass: prop_types_1.default.string,
    gutterSize: prop_types_1.default.string,
    collapse: prop_types_1.default.bool,
    style: prop_types_1.default.object,
    children: prop_types_1.default.oneOfType([prop_types_1.default.arrayOf(prop_types_1.default.node), prop_types_1.default.node]).isRequired
};
Grid.defaultProps = {
    collapse: false
};
exports.default = Grid;
