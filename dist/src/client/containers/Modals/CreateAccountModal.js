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
 *  Updated:    2/26/19 11:49 PM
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
const accounts_1 = require("actions/accounts");
const groups_1 = require("actions/groups");
const teams_1 = require("actions/teams");
const common_1 = require("actions/common");
const BaseModal_1 = __importDefault(require("./BaseModal"));
const Button_1 = __importDefault(require("components/Button"));
const SingleSelect_1 = __importDefault(require("components/SingleSelect"));
const MultiSelect_1 = __importDefault(require("components/MultiSelect"));
const jquery_1 = __importDefault(require("jquery"));
const helpers_1 = __importDefault(require("lib/helpers"));
let CreateAccountModal = class CreateAccountModal extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.username = '';
        this.password = '';
        this.passwordConfirm = '';
        this.fullname = '';
        this.email = '';
        this.title = '';
        this.selectedRole = '';
        this.isAgentRole = false;
        (0, mobx_1.makeObservable)(this);
    }
    componentDidMount() {
        this.props.fetchGroups({ type: 'all' });
        this.props.fetchTeams();
        this.props.fetchRoles();
        helpers_1.default.UI.inputs();
        helpers_1.default.formvalidator();
    }
    componentDidUpdate() {
        helpers_1.default.UI.reRenderInputs();
    }
    onInputChanged(e, name) {
        this[name] = e.target.value;
    }
    onRoleSelectChange(e) {
        this.selectedRole = e.target.value;
        const roleObject = this.props.roles.find(role => {
            return role.get('_id') === this.selectedRole;
        });
        this.isAgentRole = roleObject.get('isAdmin') || roleObject.get('isAgent');
        if (!this.selectedRole || this.selectedRole.length < 1)
            this.roleSelectErrorMessage.classList.remove('hide');
        else
            this.roleSelectErrorMessage.classList.add('hide');
    }
    onGroupSelectChange() {
        const selectedGroups = this.groupSelect.getSelected();
        if (!selectedGroups || selectedGroups.length < 1)
            this.groupSelectErrorMessage.classList.remove('hide');
        else
            this.groupSelectErrorMessage.classList.add('hide');
    }
    onFormSubmit(e) {
        e.preventDefault();
        const $form = (0, jquery_1.default)(e.target);
        let isValid = true;
        if (!$form.isValid(null, null, false))
            isValid = false;
        if (!this.selectedRole || this.selectedRole.length < 1) {
            this.roleSelectErrorMessage.classList.remove('hide');
            if (isValid)
                isValid = false;
        }
        else
            this.roleSelectErrorMessage.classList.add('hide');
        const selectedGroups = this.groupSelect ? this.groupSelect.getSelected() : undefined;
        if (selectedGroups) {
            if (selectedGroups.length < 1) {
                this.groupSelectErrorMessage.classList.remove('hide');
                if (isValid)
                    isValid = false;
            }
            else
                this.groupSelectErrorMessage.classList.add('hide');
        }
        if (!isValid)
            return;
        const payload = {
            username: this.username,
            fullname: this.fullname,
            title: this.title,
            email: this.email,
            groups: this.groupSelect ? this.groupSelect.getSelected() : undefined,
            teams: this.teamSelect ? this.teamSelect.getSelected() : undefined,
            role: this.selectedRole,
            password: this.password.length > 3 ? this.password : undefined,
            passwordConfirm: this.passwordConfirm.length > 3 ? this.passwordConfirm : undefined
        };
        this.props.createAccount(payload);
    }
    render() {
        const roles = this.props.roles
            .map(role => {
            return { text: role.get('name'), value: role.get('_id') };
        })
            .toArray();
        const groups = this.props.groups
            .map(group => {
            return { text: group.get('name'), value: group.get('_id') };
        })
            .toArray();
        const teams = this.props.teams
            .map(team => {
            return { text: team.get('name'), value: team.get('_id') };
        })
            .toArray();
        return (<BaseModal_1.default parentExtraClass={'pt-0'} extraClass={'p-0 pb-25'}>
        <div className='user-heading' style={{ minHeight: '130px', background: '#1976d2', padding: '24px' }}>
          <div className='uk-width-1-1'>
            <div style={{ width: '82px', height: '82px', float: 'left', marginRight: '24px', position: 'relative' }}>
              <div className='mediumProfilePic' style={{ position: 'relative' }}>
                <img src={`/uploads/users/defaultProfile.jpg`} alt='Profile Picture'/>
              </div>
            </div>
            <div className='user-heading-content'>
              <h2>
                <span className={'uk-text-truncate'}>Create Account</span>
                <span className='sub-heading'>Please provide account details below</span>
              </h2>
            </div>
          </div>
        </div>
        <div style={{ margin: '24px 24px 0 24px' }}>
          <form className='uk-form-stacked' onSubmit={e => this.onFormSubmit(e)}>
            <div className='uk-margin-medium-bottom'>
              <label className='uk-form-label'>Username</label>
              <input type='text' className={'md-input'} value={this.username} onChange={e => this.onInputChanged(e, 'username')} data-validation={'length'} data-validation-length={'min4'} data-validation-error-msg={'Username must contain at least 4 characters.'}/>
            </div>
            <div className='uk-margin-medium-bottom uk-clearfix'>
              <div className='uk-float-left' style={{ width: '50%', paddingRight: '20px' }}>
                <label className={'uk-form-label'}>Name</label>
                <input type='text' className={'md-input'} value={this.fullname} onChange={e => this.onInputChanged(e, 'fullname')} data-validation={'length'} data-validation-length={'min1'} data-validation-error-msg={'Name must contain at least 1 character.'}/>
              </div>
              <div className='uk-float-left uk-width-1-2'>
                <label className={'uk-form-label'}>Title</label>
                <input type='text' className={'md-input'} value={this.title} onChange={e => this.onInputChanged(e, 'title')}/>
              </div>
            </div>
            <div className='uk-margin-medium-bottom uk-clearfix'>
              <div className='uk-float-left' style={{ width: '50%', paddingRight: '20px' }}>
                <label className={'uk-form-label'}>Password</label>
                <input type='password' className={'md-input'} name={'password_confirmation'} value={this.password} onChange={e => this.onInputChanged(e, 'password')}/>
              </div>
              <div className='uk-float-left uk-width-1-2'>
                <label className={'uk-form-label'}>Confirm Password</label>
                <input type='password' className={'md-input'} name={'password'} value={this.passwordConfirm} onChange={e => this.onInputChanged(e, 'passwordConfirm')} data-validation='confirmation' data-validation-error-msg={'Password does not match'}/>
              </div>
            </div>
            <div className='uk-margin-medium-bottom'>
              <label className='uk-form-label'>Email</label>
              <input type='email' className={'md-input'} value={this.email} onChange={e => this.onInputChanged(e, 'email')} data-validation='email'/>
            </div>
            <div className='uk-margin-medium-bottom'>
              <label className={'uk-form-label'}>Role</label>
              <SingleSelect_1.default items={roles} width={'100'} showTextbox={false} onSelectChange={e => this.onRoleSelectChange(e)}/>
              <span className='hide help-block' style={{ display: 'inline-block', marginTop: '10px', fontWeight: 'bold', color: '#d85030' }} ref={r => (this.roleSelectErrorMessage = r)}>
                Please select a role for this user
              </span>
            </div>
            {!this.isAgentRole && (<div>
                <div className='uk-margin-medium-bottom'>
                  <label className='uk-form-label'>Groups</label>
                  <MultiSelect_1.default items={groups} onChange={e => this.onGroupSelectChange(e)} ref={r => (this.groupSelect = r)}/>
                  <span className={'hide help-block'} style={{ display: 'inline-block', marginTop: '3px', fontWeight: 'bold', color: '#d85030' }} ref={r => (this.groupSelectErrorMessage = r)}>
                    Please select a group for this user.
                  </span>
                </div>
              </div>)}
            {this.isAgentRole && (<div>
                <div className='uk-margin-medium-bottom'>
                  <label className='uk-form-label'>Teams</label>
                  <MultiSelect_1.default items={teams} onChange={() => { }} ref={r => (this.teamSelect = r)}/>
                </div>
              </div>)}
            <div className='uk-modal-footer uk-text-right'>
              <Button_1.default text={'Close'} flat={true} waves={true} extraClass={'uk-modal-close'}/>
              <Button_1.default text={'Create Account'} flat={true} waves={true} style={'success'} type={'submit'}/>
            </div>
          </form>
        </div>
      </BaseModal_1.default>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], CreateAccountModal.prototype, "username", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], CreateAccountModal.prototype, "password", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], CreateAccountModal.prototype, "passwordConfirm", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], CreateAccountModal.prototype, "fullname", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], CreateAccountModal.prototype, "email", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], CreateAccountModal.prototype, "title", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], CreateAccountModal.prototype, "isAgentRole", void 0);
CreateAccountModal = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], CreateAccountModal);
CreateAccountModal.propTypes = {
    common: prop_types_1.default.object.isRequired,
    groups: prop_types_1.default.object.isRequired,
    teams: prop_types_1.default.object.isRequired,
    roles: prop_types_1.default.object.isRequired,
    createAccount: prop_types_1.default.func.isRequired,
    fetchGroups: prop_types_1.default.func.isRequired,
    unloadGroups: prop_types_1.default.func.isRequired,
    fetchTeams: prop_types_1.default.func.isRequired,
    unloadTeams: prop_types_1.default.func.isRequired,
    fetchRoles: prop_types_1.default.func.isRequired
};
const mapStateToProps = state => ({
    roles: state.shared.roles,
    common: state.common,
    groups: state.groupsState.groups,
    teams: state.teamsState.teams
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, {
    createAccount: accounts_1.createAccount,
    fetchGroups: groups_1.fetchGroups,
    unloadGroups: groups_1.unloadGroups,
    fetchTeams: teams_1.fetchTeams,
    unloadTeams: teams_1.unloadTeams,
    fetchRoles: common_1.fetchRoles
})(CreateAccountModal);
