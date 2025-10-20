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
 *  Updated:    2/2/19 8:45 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const findIndex_1 = __importDefault(require("lodash/findIndex"));
const Menu_1 = __importDefault(require("components/Settings/Menu"));
const MenuItem_1 = __importDefault(require("components/Settings/MenuItem"));
const body_1 = __importDefault(require("./body"));
const helpers_1 = __importDefault(require("lib/helpers"));
class SplitSettingsPanel extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.state = {
            activeChild: ''
        };
    }
    componentDidMount() {
        helpers_1.default.setupScrollers();
    }
    componentDidUpdate() {
        if ((0, findIndex_1.default)(this.props.menuItems, ['key', this.state.activeChild]) === -1 && this.props.menuItems.length > 0) {
            this.setState({
                activeChild: this.props.menuItems[0].key
            });
        }
    }
    switchChild(key) {
        this.setState({
            activeChild: key
        });
    }
    render() {
        const { title, subtitle, rightComponent, menuItems, tooltip } = this.props;
        return (<div className='setting-item-wrap uk-margin-medium-bottom'>
        <div className='panel trupanel nopadding no-hover-shadow uk-overflow-hidden' style={{ minHeight: '60px', height: 'auto' }}>
          <div className='left'>
            <h6 style={{ padding: '0 0 0 15px', margin: '15px 0 0 0', fontSize: '16px', lineHeight: '14px' }}>
              {title}
              {tooltip && (<i className='material-icons' style={{ color: '#888', fontSize: '16px', cursor: 'pointer', lineHeight: '3px', marginLeft: '4px' }} data-uk-tooltip="{cls:'long-text'}" title={tooltip}>
                  error
                </i>)}
            </h6>
            <h5 style={{ padding: '0 0 10px 15px', margin: '2px 0 0 0', fontSize: '12px' }} className={'uk-text-muted'}>
              {subtitle}
            </h5>
          </div>
          <div className='right'>
            <div style={{ margin: '12px 10px 0 0' }}>{rightComponent}</div>
          </div>
          <hr className='nomargin-top clear'/>
          <div className='panel-body2'>
            <div className='uk-grid uk-grid-collapse'>
              <div className='split-panel-categories uk-width-1-4 uk-width-large-1-5 scrollable br' style={{ minHeight: '300px', overflow: 'hidden auto' }}>
                <Menu_1.default hideBorders={true} draggable={this.props.menuDraggable} onMenuDrag={this.props.menuOnDrag}>
                  {menuItems.map(item => {
                return (<MenuItem_1.default active={this.state.activeChild === item.key} key={item.key} dragKey={item.key} title={item.title} onClick={() => {
                        this.switchChild(item.key);
                    }} draggable={this.props.menuDraggable}/>);
            })}
                </Menu_1.default>
              </div>
              <div className={'uk-width-3-4 uk-width-large-4-5' + (this.props.scrollable ? ' scrollable' : '')} style={{ padding: '20px 15px 15px 15px', maxHeight: this.props.maxHeight || 'auto' }}>
                {menuItems.map(menuItem => {
                return (<body_1.default active={this.state.activeChild === menuItem.key} key={menuItem.key} component={menuItem.bodyComponent}/>);
            })}
              </div>
            </div>
          </div>
          {this.props.footer && <div className={'panel-footer'}>{this.props.footer}</div>}
        </div>
      </div>);
    }
}
SplitSettingsPanel.propTypes = {
    title: prop_types_1.default.string.isRequired,
    subtitle: prop_types_1.default.oneOfType([prop_types_1.default.string, prop_types_1.default.element]),
    tooltip: prop_types_1.default.string,
    rightComponent: prop_types_1.default.element,
    scrollable: prop_types_1.default.bool,
    maxHeight: prop_types_1.default.string,
    footer: prop_types_1.default.element,
    menuItems: prop_types_1.default.oneOfType([prop_types_1.default.arrayOf(prop_types_1.default.object), prop_types_1.default.object]).isRequired,
    menuDraggable: prop_types_1.default.bool,
    menuOnDrag: prop_types_1.default.func
};
exports.default = SplitSettingsPanel;
