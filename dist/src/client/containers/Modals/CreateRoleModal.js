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
 *  Updated:    2/16/19 4:29 PM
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
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
const react_redux_1 = require("react-redux");
const settings_1 = require("actions/settings");
const Button_1 = __importDefault(require("components/Button"));
const BaseModal_1 = __importDefault(require("./BaseModal"));
let CreateRoleModal = class CreateRoleModal extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.name = '';
        (0, mobx_1.makeObservable)(this);
    }
    onNameChange(e) {
        this.name = e.target.value;
    }
    onCreateRoleClicked(e) {
        e.preventDefault();
        this.props.createRole({ name: this.name });
    }
    render() {
        return (<BaseModal_1.default>
        <div className={'uk-form-stacked'}>
          <div>
            <h2 className={'nomargin mb-5'}>Create Role</h2>
            <p className='uk-text-muted'>Once created, the role will become editable in the permission editor</p>

            <label>Role Name</label>
            <input type='text' className={'md-input'} name={'name'} data-validation='length' data-validation-length='min3' data-validation-error-msg='Please enter a valid role name. Role name must contain at least 3 characters.' value={this.name} onChange={e => this.onNameChange(e)}/>
          </div>
          <div className='uk-modal-footer uk-text-right'>
            <Button_1.default text={'Close'} extraClass={'uk-modal-close'} flat={true} waves={true}/>
            <Button_1.default text={'Create'} type={'button'} flat={true} waves={true} style={'success'} onClick={e => this.onCreateRoleClicked(e)}/>
          </div>
        </div>
      </BaseModal_1.default>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], CreateRoleModal.prototype, "name", void 0);
CreateRoleModal = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], CreateRoleModal);
CreateRoleModal.propTypes = {
    createRole: prop_types_1.default.func.isRequired
};
exports.default = (0, react_redux_1.connect)(null, { createRole: settings_1.createRole })(CreateRoleModal);
