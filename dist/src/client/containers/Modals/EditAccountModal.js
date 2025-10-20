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
 *  Updated:    2/23/19 4:03 PM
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
const axios_1 = __importDefault(require("axios"));
const logger_1 = __importDefault(require("../../logger"));
const accounts_1 = require("actions/accounts");
const groups_1 = require("actions/groups");
const teams_1 = require("actions/teams");
const departments_1 = require("actions/departments");
const common_1 = require("actions/common");
const Button_1 = __importDefault(require("components/Button"));
const BaseModal_1 = __importDefault(require("containers/Modals/BaseModal"));
const SingleSelect_1 = __importDefault(require("components/SingleSelect"));
const MultiSelect_1 = __importDefault(require("components/MultiSelect"));
const helpers_1 = __importDefault(require("lib/helpers"));
let EditAccountModal = class EditAccountModal extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.name = '';
        this.title = '';
        this.password = '';
        this.confirmPassword = '';
        this.email = '';
        this.selectedRole = '';
        this.isAgentRole = false;
        (0, mobx_1.makeObservable)(this);
    }
    componentDidMount() {
        this.name = this.props.user.fullname;
        this.title = this.props.user.title;
        this.email = this.props.user.email;
        this.isAgentRole = this.props.user.role.isAdmin || this.props.user.role.isAgent;
        helpers_1.default.UI.inputs();
        helpers_1.default.UI.reRenderInputs();
        this.props.fetchGroups({ type: 'all' });
        this.props.fetchTeams();
        this.props.fetchDepartments();
        this.props.fetchRoles();
    }
    componentDidUpdate() {
        helpers_1.default.UI.reRenderInputs();
    }
    componentWillUnmount() {
        this.props.unloadGroups();
        this.props.unloadTeams();
        this.props.unloadDepartments();
    }
    onFileBtnClick(e) {
        e.stopPropagation();
        if (this.uploadImageInput)
            this.uploadImageInput.click();
    }
    onImageUploadChanged(e) {
        const self = e.target;
        const that = this;
        const formData = new FormData();
        formData.append('username', this.props.user.username);
        formData.append('_id', this.props.user._id);
        formData.append('image', self.files[0]);
        axios_1.default
            .post('/accounts/uploadImage', formData)
            .then(res => {
            const timestamp = new Date().getTime();
            that.uploadProfileImage.setAttribute('src', `${res.data}?${timestamp}`);
        })
            .catch(err => {
            logger_1.default.error(err);
        });
    }
    onInputChanged(e, stateName) {
        this[stateName] = e.target.value;
    }
    onRoleSelectChange(e) {
        this.selectedRole = e.target.value;
        const roleObject = this.props.roles.find(role => {
            return role.get('_id') === this.selectedRole;
        });
        this.isAgentRole = roleObject.get('isAdmin') || roleObject.get('isAgent');
    }
    onSubmitSaveAccount(e) {
        e.preventDefault();
        if (!this.props.edit)
            return;
        const data = {
            username: this.props.user.username,
            fullname: this.name,
            title: this.title,
            email: this.email,
            groups: !this.isAgentRole && this.groupSelect ? this.groupSelect.getSelected() : undefined,
            teams: this.isAgentRole && this.teamsSelect ? this.teamsSelect.getSelected() : undefined,
            role: this.selectedRole,
            password: this.password.length > 0 ? this.password : undefined,
            passwordConfirm: this.confirmPassword.length > 0 ? this.confirmPassword : undefined
        };
        this.props.saveEditAccount(data);
    }
    render() {
        const { user, edit } = this.props;
        const customer = !this.isAgentRole;
        const profilePicture = user.image || 'defaultProfile.jpg';
        const parsedRoles = helpers_1.default.getRolesByHierarchy();
        const roles = parsedRoles.map(role => {
            return { text: role.name, value: role._id };
        });
        const teams = this.props.teams
            ? this.props.teams
                .map(team => {
                return { text: team.get('name'), value: team.get('_id') };
            })
                .toArray()
            : [];
        const departments = this.props.departments
            ? this.props.departments
                .map(department => {
                return { text: department.get('name'), value: department.get('_id') };
            })
                .toArray()
            : [];
        const groups = this.props.groups
            ? this.props.groups
                .map(group => {
                return { text: group.get('name'), value: group.get('_id') };
            })
                .toArray()
            : [];
        if (!user.teams)
            user.teams = [];
        if (!user.departments)
            user.departments = [];
        if (!user.groups)
            user.groups = [];
        return (<BaseModal_1.default parentExtraClass={'pt-0'} extraClass={'p-0 pb-25'} options={{ bgclose: false }}>
        <div className='user-heading' style={{ minHeight: '130px', background: '#1976d2', padding: '24px' }}>
          <div className='uk-width-1-1'>
            <div style={{ width: '82px', height: '82px', float: 'left', marginRight: '24px', position: 'relative' }}>
              {edit && (<form className={'form nomargin'} encType={'multipart/form-data'}>
                  <div className='mediumProfilePic' style={{ position: 'relative' }}>
                    <input name={'_id'} type='hidden' value={user._id} readOnly={true}/>
                    <input name={'username'} type='hidden' value={user.username} readOnly={true}/>
                    <input type='file' style={{ display: 'none' }} ref={r => (this.uploadImageInput = r)} onChange={e => this.onImageUploadChanged(e)}/>
                    <img src={`/uploads/users/${profilePicture}`} alt='Profile Picture' ref={r => (this.uploadProfileImage = r)}/>
                  </div>
                  <div className='profile-picture-controls'>
                    <span className='btn-file' onClick={e => this.onFileBtnClick(e)}>
                      <i className='material-icons'>file_upload</i>
                    </span>
                  </div>
                </form>)}
              {!edit && (<div className='mediumProfilePic' style={{ position: 'relative' }}>
                  <img src={`/uploads/users/${profilePicture}`} alt='Profile Picture' ref={r => (this.uploadProfileImage = r)}/>
                </div>)}
            </div>
            <div className='user-heading-content'>
              <h2>
                <span className={'uk-text-truncate'}>{user.username}</span>
                <span className='sub-heading'>{user.title}</span>
              </h2>
            </div>
          </div>
        </div>
        <div style={{ margin: '24px 24px 0 24px' }}>
          <form className='uk-form-stacked' onSubmit={e => this.onSubmitSaveAccount(e)}>
            <div className='uk-margin-medium-bottom uk-clearfix'>
              <div className='uk-float-left' style={{ width: '50%', paddingRight: '20px' }}>
                <label className={'uk-form-label'}>Name</label>
                <input type='text' className={'md-input'} value={this.name} onChange={e => this.onInputChanged(e, 'name')} disabled={!edit}/>
              </div>
              <div className='uk-float-left uk-width-1-2'>
                <label className={'uk-form-label'}>Title</label>
                <input type='text' className={'md-input'} value={this.title} onChange={e => this.onInputChanged(e, 'title')} disabled={!edit}/>
              </div>
            </div>
            {edit && (<div>
                <div className='uk-margin-medium-bottom uk-clearfix'>
                  <div className='uk-float-left' style={{ width: '50%', paddingRight: '20px' }}>
                    <label className={'uk-form-label'}>Password</label>
                    <input type='password' className={'md-input'} value={this.password} onChange={e => this.onInputChanged(e, 'password')}/>
                  </div>
                  <div className='uk-float-left uk-width-1-2'>
                    <label className={'uk-form-label'}>Confirm Password</label>
                    <input type='password' className={'md-input'} value={this.confirmPassword} onChange={e => this.onInputChanged(e, 'confirmPassword')}/>
                  </div>
                </div>
              </div>)}
            <div className='uk-margin-medium-bottom'>
              <label className='uk-form-label'>Email</label>
              <input type='email' className={'md-input'} value={this.email} onChange={e => this.onInputChanged(e, 'email')} disabled={!edit}/>
            </div>
            {edit && (<div className='uk-margin-medium-bottom'>
                <label className={'uk-form-label'}>Role</label>
                <SingleSelect_1.default items={roles} width={'100'} showTextbox={false} defaultValue={user.role._id} onSelectChange={e => this.onRoleSelectChange(e)} disabled={!edit}/>
              </div>)}
            {this.props.groups && customer && (<div className='uk-margin-medium-bottom'>
                <label className='uk-form-label'>Groups</label>
                <MultiSelect_1.default items={groups} initialSelected={user.groups.map(i => i._id)} onChange={() => { }} ref={r => (this.groupSelect = r)} disabled={!edit}/>
              </div>)}
            {!customer && (<div>
                <div className='uk-margin-medium-bottom'>
                  <label className='uk-form-label'>Teams</label>
                  <MultiSelect_1.default items={teams} initialSelected={user.teams.map(i => i._id)} onChange={() => { }} ref={r => (this.teamsSelect = r)} disabled={!edit}/>
                </div>

                <div className='uk-margin-medium-bottom'>
                  <label className='uk-form-label'>Departments</label>
                  <MultiSelect_1.default items={departments} initialSelected={user.departments.map(i => i._id)} onChange={() => { }} disabled={true}/>
                </div>
              </div>)}
            <div className='uk-modal-footer uk-text-right'>
              <Button_1.default text={'Close'} flat={true} waves={true} extraClass={'uk-modal-close'}/>
              <Button_1.default text={'Save Account'} flat={true} waves={true} style={'primary'} type={'submit'} disabled={!edit}/>
            </div>
          </form>
        </div>
      </BaseModal_1.default>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], EditAccountModal.prototype, "name", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], EditAccountModal.prototype, "title", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], EditAccountModal.prototype, "password", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], EditAccountModal.prototype, "confirmPassword", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], EditAccountModal.prototype, "email", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], EditAccountModal.prototype, "isAgentRole", void 0);
EditAccountModal = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], EditAccountModal);
EditAccountModal.propTypes = {
    edit: prop_types_1.default.bool.isRequired,
    user: prop_types_1.default.object.isRequired,
    groups: prop_types_1.default.object.isRequired,
    teams: prop_types_1.default.object.isRequired,
    departments: prop_types_1.default.object.isRequired,
    saveEditAccount: prop_types_1.default.func.isRequired,
    fetchGroups: prop_types_1.default.func.isRequired,
    unloadGroups: prop_types_1.default.func.isRequired,
    fetchTeams: prop_types_1.default.func.isRequired,
    unloadTeams: prop_types_1.default.func.isRequired,
    fetchDepartments: prop_types_1.default.func.isRequired,
    unloadDepartments: prop_types_1.default.func.isRequired,
    fetchRoles: prop_types_1.default.func.isRequired,
    roles: prop_types_1.default.object.isRequired
};
EditAccountModal.defaultProps = {
    edit: false
};
const mapStateToProps = state => ({
    groups: state.groupsState.groups,
    teams: state.teamsState.teams,
    departments: state.departmentsState.departments,
    roles: state.shared.roles
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, {
    saveEditAccount: accounts_1.saveEditAccount,
    fetchGroups: groups_1.fetchGroups,
    unloadGroups: groups_1.unloadGroups,
    fetchTeams: teams_1.fetchTeams,
    unloadTeams: teams_1.unloadTeams,
    fetchDepartments: departments_1.fetchDepartments,
    unloadDepartments: departments_1.unloadDepartments,
    fetchRoles: common_1.fetchRoles
})(EditAccountModal);
