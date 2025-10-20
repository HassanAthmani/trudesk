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
const lodash_1 = require("lodash");
const helpers_1 = __importDefault(require("lib/helpers"));
class Button extends react_1.default.Component {
    constructor(props) {
        super(props);
    }
    componentDidMount() {
        helpers_1.default.UI.waves();
    }
    click() {
        if (this.button)
            this.button.click();
    }
    render() {
        const { type, small, flat, style, text, icon, onClick, waves, disabled, extraClass, styleOverride, hasDropdown } = this.props;
        const classBuild = (small ? ' md-btn-small ' : '') +
            (flat ? ' md-btn-flat ' : '') +
            (waves ? ' md-btn-wave ' : '') +
            (style && style && flat ? ' md-btn-flat-' + style : style ? ' md-btn-' + style : '') +
            (disabled ? ' disabled ' : '') +
            ' ' +
            extraClass;
        let renderStyleOverride = styleOverride;
        if (small) {
            if (renderStyleOverride)
                (0, lodash_1.merge)(renderStyleOverride, { maxHeight: '27px' });
            else
                renderStyleOverride = { maxHeight: '27px' };
            if (hasDropdown)
                (0, lodash_1.merge)(renderStyleOverride, { paddingRight: '12px' });
            if (icon)
                (0, lodash_1.merge)(renderStyleOverride, { padding: '0 10px' });
        }
        return (<button className={'uk-clearfix md-btn' + classBuild} onClick={onClick} type={type ? type : 'button'} disabled={disabled} style={renderStyleOverride} ref={r => (this.button = r)}>
        {icon && (<i className={'material-icons'} style={{ fontSize: '18px', margin: '5px 0' }}>
            {icon}
          </i>)}
        {text && <div className={'uk-float-left uk-width-1-1 uk-text-center'}> {text}</div>}
        {hasDropdown && (<i className={'material-icons'} style={{ fontSize: '18px', margin: '5px 0 0 5px' }}>
            
          </i>)}
      </button>);
    }
}
Button.propTypes = {
    type: prop_types_1.default.string,
    text: prop_types_1.default.string,
    icon: prop_types_1.default.string,
    flat: prop_types_1.default.bool,
    style: prop_types_1.default.string,
    styleOverride: prop_types_1.default.object,
    hasDropdown: prop_types_1.default.bool,
    small: prop_types_1.default.bool,
    waves: prop_types_1.default.bool,
    disabled: prop_types_1.default.bool,
    extraClass: prop_types_1.default.string,
    onClick: prop_types_1.default.func
};
Button.defaultProps = {
    disabled: false,
    hasDropdown: false,
    flat: false,
    waves: true,
    type: 'button'
};
exports.default = Button;
