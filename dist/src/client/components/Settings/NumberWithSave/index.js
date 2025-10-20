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
const react_redux_1 = require("react-redux");
const helpers_1 = __importDefault(require("lib/helpers"));
const settings_1 = require("actions/settings");
class NumberWithSave extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.state = {
            value: this.props.value
        };
    }
    componentDidMount() {
        helpers_1.default.UI.inputs();
    }
    static getDerivedStateFromProps(nextProps, state) {
        if (!state.value) {
            return {
                value: nextProps.value
            };
        }
        return null;
    }
    onSaveClicked() {
        this.props.updateSetting({ name: this.props.settingName, value: this.state.value, stateName: this.props.stateName });
    }
    updateValue(evt) {
        this.setState({
            value: evt.target.value
        });
    }
    render() {
        let width = '75%';
        if (this.props.width)
            width = this.props.width;
        return (<div className='uk-width-3-4 uk-float-right'>
        <div className='uk-width-1-4 uk-float-right' style={{ marginTop: '10px', textAlign: 'center' }}>
          <button className='md-btn md-btn-small' onClick={e => this.onSaveClicked(e)}>
            Save
          </button>
        </div>
        <div className='uk-width-3-4 uk-float-right' style={{ paddingRight: '10px', width: width }}>
          <input id={this.props.stateName} className='md-input' type='number' value={this.state.value} onChange={evt => this.updateValue(evt)}/>
        </div>
      </div>);
    }
}
NumberWithSave.propTypes = {
    updateSetting: prop_types_1.default.func.isRequired,
    settingName: prop_types_1.default.string.isRequired,
    stateName: prop_types_1.default.string.isRequired,
    value: prop_types_1.default.oneOfType([prop_types_1.default.string, prop_types_1.default.number]),
    width: prop_types_1.default.string
};
exports.default = (0, react_redux_1.connect)(null, { updateSetting: settings_1.updateSetting })(NumberWithSave);
