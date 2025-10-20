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
 *  Updated:    2/22/19 11:19 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const DropdownTrigger_1 = __importDefault(require("components/Dropdown/DropdownTrigger"));
const Dropdown_1 = __importDefault(require("components/Dropdown"));
const SpinLoader_1 = __importDefault(require("components/SpinLoader"));
const clsx_1 = __importDefault(require("clsx"));
class TruCard extends react_1.default.Component {
    render() {
        return (<div className={(0, clsx_1.default)('tru-card-wrapper', 'uk-position-relative', this.props.fullSize && 'uk-width-1-1 uk-height-1-1')} style={this.props.style}>
        <SpinLoader_1.default animate={this.props.animateLoader} animateDelay={this.props.animateDelay} active={this.props.loaderActive}/>
        <div className={(0, clsx_1.default)('tru-card', this.props.hover && 'tru-card-hover', this.props.fullSize && 'uk-width-1-1 uk-height-1-1')}>
          {this.props.showMoveHandle && (<div style={{ cursor: 'move', position: 'absolute', top: 2, right: 8 }}>
              <i className='material-icons'>drag_handle</i>
            </div>)}
          {this.props.header && (<div className={'tru-card-head ' + (this.props.extraHeadClass || '')}>
              {this.props.menu && (<div className={'tru-card-head-menu'}>
                  <DropdownTrigger_1.default pos={'bottom-right'} mode={'click'}>
                    <i className='material-icons tru-icon'>more_vert</i>
                    <Dropdown_1.default small={true}>
                      {this.props.menu.map(child => {
                        return child;
                    })}
                    </Dropdown_1.default>
                  </DropdownTrigger_1.default>
                </div>)}
              {/* HEADER TEXT */}
              {this.props.header && <div className={'uk-text-center'}>{this.props.header}</div>}
            </div>)}
          {/* Tru Card Content */}
          <div className={'tru-card-content uk-clearfix ' + (this.props.extraContentClass || '')}>
            {this.props.content}
          </div>
        </div>
      </div>);
    }
}
TruCard.propTypes = {
    menu: prop_types_1.default.arrayOf(prop_types_1.default.element),
    header: prop_types_1.default.element,
    extraHeadClass: prop_types_1.default.string,
    extraContentClass: prop_types_1.default.string,
    content: prop_types_1.default.element.isRequired,
    loaderActive: prop_types_1.default.bool,
    hover: prop_types_1.default.bool,
    fullSize: prop_types_1.default.bool,
    showMoveHandle: prop_types_1.default.bool,
    style: prop_types_1.default.object,
    animateLoader: prop_types_1.default.bool,
    animateDelay: prop_types_1.default.number
};
TruCard.defaultProps = {
    loaderActive: false,
    hover: true,
    fullSize: true,
    showMoveHandle: false,
    animateLoader: false,
    animateDelay: 600
};
exports.default = TruCard;
