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
const helpers_1 = __importDefault(require("lib/helpers"));
class Table extends react_1.default.Component {
    render() {
        const { headers, striped, stickyHeader, children, extraClass, useBody } = this.props;
        const tableClass = 'uk-table' +
            (striped ? ' uk-table-striped stripe' : '') +
            (stickyHeader ? ' sticky-header fixed-width' : '') +
            (extraClass ? ' ' + extraClass : '');
        return (<table className={tableClass} style={this.props.style} ref={this.props.tableRef}>
        {headers && (<thead>
            <tr>{headers}</tr>
          </thead>)}
        {useBody && <tbody className={'scrollable full-height c91-fix'}>{children}</tbody>}
        {!useBody && children}
      </table>);
    }
}
Table.propTypes = {
    headers: prop_types_1.default.arrayOf(prop_types_1.default.element),
    tableRef: prop_types_1.default.func,
    striped: prop_types_1.default.bool,
    stickyHeader: prop_types_1.default.bool,
    children: prop_types_1.default.oneOfType([prop_types_1.default.arrayOf(prop_types_1.default.node), prop_types_1.default.node]).isRequired,
    style: prop_types_1.default.object,
    extraClass: prop_types_1.default.string,
    useBody: prop_types_1.default.bool
};
Table.defaultProps = {
    striped: true,
    stickyHeader: true,
    useBody: true
};
exports.default = Table;
