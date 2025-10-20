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
 *  Updated:    2/18/22 10:06 PM
 *  Copyright (c) 2014-2022. All rights reserved.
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
const helpers_1 = __importDefault(require("lib/helpers"));
const logger_1 = __importDefault(require("../../logger"));
const notices_1 = require("actions/notices");
const BaseModal_1 = __importDefault(require("containers/Modals/BaseModal"));
const react_colorful_1 = require("react-colorful");
const PopoverColorPicker_1 = require("components/PopoverColorPicker");
const MultiSelect_1 = __importDefault(require("components/MultiSelect"));
const Button_1 = __importDefault(require("components/Button"));
const jquery_1 = __importDefault(require("jquery"));
let EditNoticeModal = class EditNoticeModal extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.name = '';
        this.message = '';
        this.color = '';
        this.fontColor = '';
        (0, mobx_1.makeObservable)(this);
    }
    componentDidMount() {
        this.name = this.props.notice.name;
        this.message = this.props.notice.message;
        this.color = this.props.notice.color;
        this.fontColor = this.props.notice.fontColor;
        helpers_1.default.UI.inputs();
        helpers_1.default.UI.reRenderInputs();
        helpers_1.default.formvalidator();
    }
    componentDidUpdate(prevProps, prevState, snapshot) {
        helpers_1.default.UI.reRenderInputs();
    }
    onInputChange(target, e) {
        this[target] = e.target.value;
    }
    onFormSubmit(e) {
        e.preventDefault();
        const $form = (0, jquery_1.default)(e.target);
        if (!$form.isValid(null, null, false))
            return false;
        const payload = {
            _id: this.props.notice._id,
            name: this.name,
            message: this.message,
            color: this.color,
            fontColor: this.fontColor
        };
        this.props.updateNotice(payload);
    }
    render() {
        return (<BaseModal_1.default {...this.props} options={{ bgclose: false }}>
        <div className={'mb-25'}>
          <h2>Edit Notice</h2>
        </div>
        <form className={'uk-form-stacked'} onSubmit={e => this.onFormSubmit(e)}>
          <div className={'uk-margin-medium-bottom'}>
            <label>Name</label>
            <input type='text' className={'md-input'} value={this.name} onChange={e => this.onInputChange('name', e)} data-validation='length' data-validation-length={'min2'} data-validation-error-msg={'Please enter a notice name. (Must contain 2 characters)'}/>
          </div>
          <div className={'uk-margin-medium-bottom'}>
            <label>Message</label>
            <textarea className={'md-input'} value={this.message} onChange={e => this.onInputChange('message', e)} data-validation='length' data-validation-length={'min10'} data-validation-error-msg={'Please enter a notice message. (Must contain 10 characters)'}/>
          </div>
          <div>
            <span style={{ display: 'inline-block', float: 'left', paddingTop: 5 }}>Background Color</span>
            <PopoverColorPicker_1.PopoverColorPicker color={this.color} onChange={c => {
                this.color = c;
            }} style={{ float: 'left', marginLeft: 5, marginRight: 15 }}/>
            <span style={{ display: 'inline-block', float: 'left', paddingTop: 5 }}>Font Color</span>
            <PopoverColorPicker_1.PopoverColorPicker color={this.fontColor} onChange={c => {
                this.fontColor = c;
            }} style={{ float: 'left', marginLeft: 5 }}/>
          </div>

          <div className='uk-modal-footer uk-text-right'>
            <Button_1.default text={'Close'} flat={true} waves={true} extraClass={'uk-modal-close'}/>
            <Button_1.default text={'Save Notice'} flat={true} waves={true} style={'primary'} type={'submit'}/>
          </div>
        </form>
      </BaseModal_1.default>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], EditNoticeModal.prototype, "name", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], EditNoticeModal.prototype, "message", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], EditNoticeModal.prototype, "color", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], EditNoticeModal.prototype, "fontColor", void 0);
EditNoticeModal = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], EditNoticeModal);
EditNoticeModal.propTypes = {
    notice: prop_types_1.default.object.isRequired,
    updateNotice: prop_types_1.default.func.isRequired
};
const mapStateToProps = state => ({});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { updateNotice: notices_1.updateNotice })(EditNoticeModal);
