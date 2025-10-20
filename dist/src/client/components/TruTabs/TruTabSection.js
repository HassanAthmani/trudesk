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
 *  Updated:    6/22/19 1:05 PM
 *  Copyright (c) 2014-2019 Trudesk, Inc. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const clsx_1 = __importDefault(require("clsx"));
class TruTabSection extends react_1.default.Component {
    render() {
        const { sectionId, active } = this.props;
        return (<div className={(0, clsx_1.default)('tru-tab-section', !active && 'hidden')} data-tabid={sectionId} style={this.props.style || { paddingTop: 20 }}>
        {this.props.children}
      </div>);
    }
}
TruTabSection.propTypes = {
    sectionId: prop_types_1.default.oneOfType([prop_types_1.default.string, prop_types_1.default.number]).isRequired,
    active: prop_types_1.default.bool.isRequired,
    style: prop_types_1.default.object
};
TruTabSection.defaultProps = {
    active: false
};
exports.default = TruTabSection;
