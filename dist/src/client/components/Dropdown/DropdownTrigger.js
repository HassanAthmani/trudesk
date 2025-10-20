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
 *  Updated:    2/10/19 2:57 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const uikit_1 = __importDefault(require("uikit"));
class DropdownTrigger extends react_1.default.Component {
    constructor(props) {
        super(props);
    }
    componentDidMount() {
        if (this.drop) {
            uikit_1.default.dropdown(this.drop, {
                mode: this.props.mode,
                pos: this.props.pos,
                offset: this.props.offset
            });
        }
    }
    componentWillUnmount() {
        if (this.drop)
            this.drop = null;
    }
    render() {
        return (<div ref={i => (this.drop = i)} className={'uk-position-relative' + (this.props.extraClass ? ' ' + this.props.extraClass : '')} aria-haspopup={true} aria-expanded={false}>
        {this.props.children}
      </div>);
    }
}
DropdownTrigger.propTypes = {
    mode: prop_types_1.default.string,
    pos: prop_types_1.default.string,
    offset: prop_types_1.default.number,
    extraClass: prop_types_1.default.string,
    children: prop_types_1.default.oneOfType([prop_types_1.default.arrayOf(prop_types_1.default.node), prop_types_1.default.node]).isRequired
};
DropdownTrigger.defaultProps = {
    mode: 'click',
    pos: 'bottom-left'
};
exports.default = DropdownTrigger;
