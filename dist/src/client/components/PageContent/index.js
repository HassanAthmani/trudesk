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
 *  Updated:    2/22/19 11:40 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const helpers_1 = __importDefault(require("lib/helpers"));
class PageContent extends react_1.default.Component {
    componentDidMount() {
        helpers_1.default.resizeFullHeight();
        helpers_1.default.setupScrollers();
    }
    render() {
        return (<div id={this.props.id} className={'page-content no-border-top full-height scrollable ' + (this.props.extraClass || '')} style={{ padding: this.props.padding }}>
        <div style={{ paddingBottom: this.props.paddingBottom }}>{this.props.children}</div>
      </div>);
    }
}
PageContent.propTypes = {
    id: prop_types_1.default.string,
    padding: prop_types_1.default.number,
    paddingBottom: prop_types_1.default.number,
    extraClass: prop_types_1.default.string,
    children: prop_types_1.default.oneOfType([prop_types_1.default.arrayOf(prop_types_1.default.node), prop_types_1.default.node]).isRequired
};
PageContent.defaultProps = {
    padding: 25,
    paddingBottom: 100
};
exports.default = PageContent;
