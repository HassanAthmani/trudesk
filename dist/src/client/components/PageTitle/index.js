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
 *  Updated:    2/22/19 11:32 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const clsx_1 = __importDefault(require("clsx"));
class PageTitle extends react_1.default.Component {
    render() {
        const { title, rightComponent, shadow, hideBorderBottom, extraClasses } = this.props;
        return (<div className={(0, clsx_1.default)('nopadding', extraClasses)}>
        <div className={(0, clsx_1.default)('uk-width-1-1', 'page-title', 'pl-25', 'uk-clearfix', hideBorderBottom ? 'nbb' : 'dt-borderBottom', !shadow && 'noshadow')} style={{ display: 'flex', justifyContent: 'space-between' }}>
          <p style={{ flexGrow: 1 }}>{title}</p>
          <div>{rightComponent}</div>
        </div>
      </div>);
    }
}
PageTitle.propTypes = {
    title: prop_types_1.default.string.isRequired,
    shadow: prop_types_1.default.bool,
    hideBorderBottom: prop_types_1.default.bool,
    extraClasses: prop_types_1.default.string,
    rightComponent: prop_types_1.default.element
};
PageTitle.defaultProps = {
    shadow: false,
    hideBorderBottom: false
};
exports.default = PageTitle;
