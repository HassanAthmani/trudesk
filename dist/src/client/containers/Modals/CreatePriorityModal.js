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
 *  Updated:    2/4/19 1:47 AM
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
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
const tickets_1 = require("actions/tickets");
const BaseModal_1 = __importDefault(require("./BaseModal"));
const Button_1 = __importDefault(require("components/Button"));
const ColorSelector_1 = __importDefault(require("components/ColorSelector"));
const jquery_1 = __importDefault(require("jquery"));
const helpers_1 = __importDefault(require("lib/helpers"));
let CreatePriorityModal = class CreatePriorityModal extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.name = '';
        this.overdueIn = 2880;
        this.htmlColor = '#29B995';
        (0, mobx_1.makeObservable)(this);
    }
    componentDidMount() {
        helpers_1.default.UI.inputs();
        helpers_1.default.formvalidator();
    }
    onCreatePrioritySubmit(e) {
        e.preventDefault();
        const $form = (0, jquery_1.default)(e.target);
        if (!$form.isValid(null, null, false))
            return true;
        //  Form is valid... Submit..
        this.props.createPriority({
            name: this.name,
            overdueIn: this.overdueIn,
            htmlColor: this.htmlColor
        });
    }
    render() {
        return (<BaseModal_1.default {...this.props}>
        <form className={'uk-form-stacked'} onSubmit={e => this.onCreatePrioritySubmit(e)}>
          <div className='uk-margin-medium-bottom uk-clearfix'>
            <h2>Create Priority</h2>
          </div>

          <div>
            <div className='uk-clearfix'>
              <div className='z-box uk-grid uk-grid-collpase uk-clearfix'>
                <div className='uk-width-1-3'>
                  <label>Priority Name</label>
                  <input type='text' className={'md-input'} value={this.name} onChange={e => (this.name = e.target.value)} data-validation='length' data-validation-length='min3' data-validation-error-msg='Invalid name (3+ characters)'/>
                </div>
                <div className='uk-width-1-3'>
                  <label>SLA Overdue (minutes)</label>
                  <input type='text' className={'md-input'} value={this.overdueIn} onChange={e => (this.overdueIn = e.target.value)} data-validation='number' data-validation-allowing='range[1;525600]' data-validation-error-msg='Invalid SLA Time (1-525600)'/>
                </div>
                <div className='uk-width-1-3'>
                  <ColorSelector_1.default hideRevert={true} defaultColor={'#29B995'} validationEnabled={true} onChange={e => (this.htmlColor = e.target.value)}/>
                </div>
              </div>
              <div className='uk-modal-footer uk-text-right'>
                <Button_1.default text={'Cancel'} type={'button'} extraClass={'uk-modal-close'} flat={true} waves={true}/>
                <Button_1.default text={'Create'} type={'submit'} flat={true} waves={true} style={'success'}/>
              </div>
            </div>
          </div>
        </form>
      </BaseModal_1.default>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], CreatePriorityModal.prototype, "name", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], CreatePriorityModal.prototype, "overdueIn", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], CreatePriorityModal.prototype, "htmlColor", void 0);
CreatePriorityModal = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], CreatePriorityModal);
CreatePriorityModal.propTypes = {
    onPriorityCreated: prop_types_1.default.func,
    createPriority: prop_types_1.default.func.isRequired
};
exports.default = (0, react_redux_1.connect)(null, { createPriority: tickets_1.createPriority })(CreatePriorityModal);
