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
 *  Updated:    2/16/19 5:49 PM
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
const settings_1 = require("actions/settings");
const BaseModal_1 = __importDefault(require("./BaseModal"));
const Button_1 = __importDefault(require("components/Button"));
const SingleSelect_1 = __importDefault(require("components/SingleSelect"));
let DeleteRoleModal = class DeleteRoleModal extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.selectedRole = '';
        (0, mobx_1.makeObservable)(this);
    }
    onSelectChanged(e) {
        this.selectedRole = e.target.value;
    }
    onFormSubmit(e) {
        e.preventDefault();
        this.props.deleteRole({ _id: this.props.role.get('_id'), newRoleId: this.selectedRole });
    }
    render() {
        const { role } = this.props;
        const mappedRoles = this.props.shared.roles
            .filter(obj => {
            return obj.get('_id') !== role.get('_id');
        })
            .map(r => {
            return { text: r.get('name'), value: r.get('_id') };
        })
            .toArray();
        return (<BaseModal_1.default {...this.props} options={{ bgclose: false }}>
        <form className={'uk-form-stacked'} onSubmit={e => this.onFormSubmit(e)}>
          <div className='uk-margin-medium-bottom uk-clearfix'>
            <h2>Remove Role</h2>
            <span>Please select the role you wish to assign ALL users to</span>
            {/*<hr style={{ margin: '10px 0' }} />*/}
          </div>
          <div className='uk-margin-medium-bottom uk-clearfix'>
            <div className='uk-float-left' style={{ width: '100%' }}>
              <label className={'uk-form-label nopadding nomargin'}>Type</label>
              <SingleSelect_1.default showTextbox={false} items={mappedRoles} onSelectChange={e => this.onSelectChanged(e)} value={this.selectedRole}/>
            </div>
          </div>
          <div className='uk-margin-medium-bottom uk-clearfix'>
            <span className='uk-text-danger'>
              WARNING: This will change all accounts with role <strong>{role.get('name')}</strong> to the selected role
              above.
              {role.get('isAdmin') && (<span className={'uk-text-danger'}>
                  The role you are about to remove is an admin role. Please ensure there is another Admin role or you
                  could be locked out!
                </span>)}
              <br />
              <br />
              <strong style={{ fontSize: '18px' }}>This is permanent!</strong>
            </span>
          </div>
          <div className='uk-modal-footer uk-text-right'>
            <Button_1.default text={'Cancel'} flat={true} waves={true} extraClass={'uk-modal-close'}/>
            <Button_1.default text={'Delete'} style={'danger'} flat={true} type={'submit'}/>
          </div>
        </form>
      </BaseModal_1.default>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], DeleteRoleModal.prototype, "selectedRole", void 0);
DeleteRoleModal = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], DeleteRoleModal);
DeleteRoleModal.propTypes = {
    role: prop_types_1.default.object,
    deleteRole: prop_types_1.default.func.isRequired,
    shared: prop_types_1.default.object.isRequired
};
const mapStateToProps = state => ({
    shared: state.shared
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { deleteRole: settings_1.deleteRole })(DeleteRoleModal);
