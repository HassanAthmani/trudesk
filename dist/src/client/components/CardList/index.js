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
 *  Updated:    3/15/19 12:19 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const helpers_1 = __importDefault(require("lib/helpers"));
class CardList extends react_1.default.Component {
    componentDidMount() {
        helpers_1.default.UI.hierarchicalSlide();
    }
    render() {
        const { header, headerRightComponent, children, extraClass } = this.props;
        return (<div className={'md-card-list-wrapper' + (extraClass ? ' ' + extraClass : '')}>
        <div className={'md-card-list'}>
          {header && <div className={'md-card-list-header heading_list'}>{header}</div>}
          {headerRightComponent && <div className={'md-card-list-header-right'}>{headerRightComponent}</div>}
          <ul className={'hierarchical_slide'} data-delay='100ms'>
            {children}
          </ul>
        </div>
      </div>);
    }
}
CardList.propTypes = {
    header: prop_types_1.default.string,
    headerRightComponent: prop_types_1.default.element,
    children: prop_types_1.default.oneOfType([prop_types_1.default.arrayOf(prop_types_1.default.node), prop_types_1.default.node]).isRequired,
    extraClass: prop_types_1.default.string
};
exports.default = CardList;
