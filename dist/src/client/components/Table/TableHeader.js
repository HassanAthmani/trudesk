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
 *  Updated:    4/3/19 1:22 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
class TableHeader extends react_1.default.Component {
    render() {
        const { width, height, padding, textAlign, text, component } = this.props;
        return (<th style={{
                width: width,
                padding: padding,
                height: height,
                verticalAlign: 'middle',
                fontSize: 12,
                textTransform: 'uppercase',
                textAlign: textAlign
            }}>
        {component}
        {text}
      </th>);
    }
}
TableHeader.propTypes = {
    width: prop_types_1.default.oneOfType([prop_types_1.default.string, prop_types_1.default.number]),
    height: prop_types_1.default.oneOfType([prop_types_1.default.string, prop_types_1.default.number]),
    padding: prop_types_1.default.oneOfType([prop_types_1.default.string, prop_types_1.default.number]),
    textAlign: prop_types_1.default.string,
    text: prop_types_1.default.string,
    component: prop_types_1.default.oneOfType([prop_types_1.default.element, prop_types_1.default.func])
};
TableHeader.defaultProps = {
    textAlign: 'left'
};
exports.default = TableHeader;
