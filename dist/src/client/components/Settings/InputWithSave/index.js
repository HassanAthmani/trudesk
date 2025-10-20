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
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const helpers_1 = __importDefault(require("lib/helpers"));
const settings_1 = require("actions/settings");
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
let InputWithSave = class InputWithSave extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.value = '';
        (0, mobx_1.makeObservable)(this);
    }
    componentDidMount() {
        this.value = this.props.initialValue ? this.props.initialValue : '';
        helpers_1.default.UI.inputs();
    }
    componentDidUpdate(prevProps, prevState, snapshot) {
        if (typeof this.props.initialValue !== 'undefined') {
            if (prevProps.initialValue !== this.props.initialValue) {
                this.value = this.props.initialValue;
            }
        }
    }
    onSaveClicked() {
        this.props.updateSetting({ name: this.props.settingName, value: this.value, stateName: this.props.stateName });
    }
    updateValue(evt) {
        this.value = evt.target.value;
    }
    render() {
        let width = '100%';
        if (this.props.width)
            width = this.props.width;
        return (<div className='uk-width-1-1 uk-float-right' style={{ width: width }}>
        <div className='uk-width-3-4 uk-float-left' style={{ paddingRight: '10px' }}>
          <input id={this.props.stateName} className='md-input md-input-width-medium' type='text' value={this.value} onChange={evt => this.updateValue(evt)}/>
        </div>
        <div className='uk-width-1-4 uk-float-right' style={{ marginTop: '10px', textAlign: 'center' }}>
          <button className='md-btn md-btn-small' onClick={e => this.onSaveClicked(e)}>
            {this.props.saveLabel ? this.props.saveLabel : 'Save'}
          </button>
        </div>
      </div>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], InputWithSave.prototype, "value", void 0);
InputWithSave = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], InputWithSave);
InputWithSave.propTypes = {
    updateSetting: prop_types_1.default.func.isRequired,
    settingName: prop_types_1.default.string.isRequired,
    stateName: prop_types_1.default.string.isRequired,
    saveLabel: prop_types_1.default.string,
    initialValue: prop_types_1.default.string,
    value: prop_types_1.default.string,
    width: prop_types_1.default.string
};
exports.default = (0, react_redux_1.connect)(null, { updateSetting: settings_1.updateSetting })(InputWithSave);
