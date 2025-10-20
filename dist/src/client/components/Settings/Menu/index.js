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
const jquery_1 = __importDefault(require("jquery"));
const uikit_1 = __importDefault(require("uikit"));
class Menu extends react_1.default.Component {
    constructor(props) {
        super(props);
    }
    componentDidMount() {
        if (this.props.draggable) {
            const menu = (0, jquery_1.default)(this.menu);
            this.menuSortable = uikit_1.default.sortable(menu, {
                handleClass: 'drag-handle'
            });
            if (this.props.onMenuDrag)
                this.menuSortable.on('change.uk.sortable', this.props.onMenuDrag);
        }
    }
    componentDidUpdate() {
        if (this.props.draggable && !this.menuSortable) {
            const menu = (0, jquery_1.default)(this.menu);
            this.menuSortable = uikit_1.default.sortable(menu, {
                handleClass: 'drag-handle'
            });
            if (this.props.onMenuDrag)
                this.menuSortable.on('change.uk.sortable', this.props.onMenuDrag);
        }
    }
    render() {
        const { hideBorders } = this.props;
        return (<ul ref={i => (this.menu = i)} className={'settings-categories scrollable' + (hideBorders ? ' noborder ' : '')} style={{ overflow: 'hidden auto' }}>
        {this.props.children}
      </ul>);
    }
}
Menu.propTypes = {
    hideBorders: prop_types_1.default.bool,
    children: prop_types_1.default.oneOfType([prop_types_1.default.arrayOf(prop_types_1.default.node), prop_types_1.default.node]).isRequired,
    draggable: prop_types_1.default.bool,
    onMenuDrag: prop_types_1.default.func
};
Menu.defaultProps = {
    draggable: false
};
exports.default = Menu;
