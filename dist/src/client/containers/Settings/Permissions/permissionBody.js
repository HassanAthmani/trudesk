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
 *  Updated:    2/15/19 6:05 PM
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
var PermissionBody_1;
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
const lodash_1 = require("lodash");
const settings_1 = require("actions/settings");
const common_1 = require("actions/common");
const Button_1 = __importDefault(require("components/Button"));
const SettingItem_1 = __importDefault(require("components/Settings/SettingItem"));
const EnableSwitch_1 = __importDefault(require("components/Settings/EnableSwitch"));
const permissionGroupPartial_1 = __importDefault(require("./permissionGroupPartial"));
const helpers_1 = __importDefault(require("lib/helpers"));
function defaultGrants() {
    return {
        all: false,
        create: false,
        view: false,
        update: false,
        delete: false,
        special: []
    };
}
let PermissionBody = PermissionBody_1 = class PermissionBody extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.isAdmin = '';
        this.isAgent = '';
        this.hasHierarchy = '';
        this.grants = [];
        this.ticketGrants = defaultGrants();
        this.commentGrants = defaultGrants();
        this.accountGrants = defaultGrants();
        this.groupGrants = defaultGrants();
        this.teamGrants = defaultGrants();
        this.departmentGrants = defaultGrants();
        this.reportGrants = defaultGrants();
        this.noticeGrants = defaultGrants();
        (0, mobx_1.makeObservable)(this);
    }
    componentDidMount() {
        this.isAdmin = this.props.role.get('isAdmin') || false;
        this.isAgent = this.props.role.get('isAgent') || false;
        this.hasHierarchy = this.props.role.get('hierarchy') || false;
        this.grants = this.props.role.get('grants').toArray() || [];
        this.parseGrants();
    }
    componentDidUpdate() {
        if (this.isAdmin === '')
            this.isAdmin = this.props.role.get('isAdmin') || false;
        if (this.isAgent === '')
            this.isAgent = this.props.role.get('isAgent') || false;
        if (this.hasHierarchy === '')
            this.hasHierarchy = this.props.role.get('hierarchy') || false;
        if (this.grants.length < 1)
            this.grants = this.props.role.get('grants').toArray() || [];
        this.parseGrants();
    }
    parseGrants() {
        if (!this.grants)
            return;
        const parsedGrants = helpers_1.default.parseRoleGrants(this.grants);
        if (parsedGrants.tickets && !(0, lodash_1.isEqual)(parsedGrants.tickets, this.ticketGrants))
            this.ticketGrants = parsedGrants.tickets;
        if (parsedGrants.comments && !(0, lodash_1.isEqual)(parsedGrants.comments, this.commentGrants))
            this.commentGrants = parsedGrants.comments;
        if (parsedGrants.accounts && !(0, lodash_1.isEqual)(parsedGrants.accounts, this.accountGrants))
            this.accountGrants = parsedGrants.accounts;
        if (parsedGrants.groups && !(0, lodash_1.isEqual)(parsedGrants.groups, this.groupGrants))
            this.groupGrants = parsedGrants.groups;
        if (parsedGrants.teams && !(0, lodash_1.isEqual)(parsedGrants.teams, this.teamGrants))
            this.teamGrants = parsedGrants.teams;
        if (parsedGrants.departments && !(0, lodash_1.isEqual)(parsedGrants.departments, this.departmentGrants))
            this.departmentGrants = parsedGrants.departments;
        if (parsedGrants.reports && !(0, lodash_1.isEqual)(parsedGrants.reports, this.reportGrants))
            this.reportGrants = parsedGrants.reports;
        if (parsedGrants.notices && !(0, lodash_1.isEqual)(parsedGrants.notices, this.noticeGrants))
            this.noticeGrants = parsedGrants.notices;
    }
    onEnableSwitchChanged(e, name) {
        this[name] = e.target.checked;
    }
    static mapTicketSpecials() {
        return [
            { title: 'Print', perm: 'print' },
            { title: 'Notes', perm: 'notes' },
            { title: 'Manage Public Tickets', perm: 'public' },
            { title: 'Can View All Tickets in Assigned Groups', perm: 'viewall' }
        ];
    }
    static mapAccountSpecials() {
        return [{ title: 'Import', perm: 'import' }];
    }
    static mapNoticeSpecials() {
        return [
            { title: 'Activate', perm: 'activate' },
            { title: 'Deactivate', perm: 'deactivate' }
        ];
    }
    onSubmit(e) {
        e.preventDefault();
        const obj = {};
        obj._id = this.props.role.get('_id');
        if (this.isAdmin) {
            obj.admin = ['*'];
            obj.settings = ['*'];
        }
        if (this.isAgent)
            obj.agent = ['*'];
        obj.hierarchy = this.hasHierarchy;
        obj.tickets = PermissionBody_1.buildPermArray(this.ticketPermGroup);
        obj.comments = PermissionBody_1.buildPermArray(this.commentPermGroup);
        obj.accounts = PermissionBody_1.buildPermArray(this.accountPermGroup);
        obj.groups = PermissionBody_1.buildPermArray(this.groupPermGroup);
        obj.teams = PermissionBody_1.buildPermArray(this.teamPermGroup);
        obj.departments = PermissionBody_1.buildPermArray(this.departmentPermGroup);
        obj.reports = PermissionBody_1.buildPermArray(this.reportPermGroup);
        obj.notices = PermissionBody_1.buildPermArray(this.noticePermGroup);
        this.props.updatePermissions(obj);
    }
    static buildPermArray(permGroup) {
        let arr = [];
        if (permGroup.all)
            arr = ['*'];
        else {
            if (permGroup.create)
                arr.push('create');
            if (permGroup.view)
                arr.push('view');
            if (permGroup.update)
                arr.push('update');
            if (permGroup.delete)
                arr.push('delete');
            if (permGroup.special)
                arr.push(permGroup.special.join(' '));
        }
        return arr;
    }
    showDeletePermissionRole(e) {
        e.preventDefault();
        this.props.showModal('DELETE_ROLE', { role: this.props.role });
    }
    render() {
        return (<div>
        <form onSubmit={e => this.onSubmit(e)}>
          <SettingItem_1.default title={'Admin'} tooltip={'Role is considered an admin. Enabling management of the trudesk instance.'} subtitle={'Is this role defined as an admin role?'} component={<EnableSwitch_1.default stateName={'isAdmin_' + this.props.role.get('_id')} label={'Enable'} checked={this.isAdmin} onChange={e => this.onEnableSwitchChanged(e, 'isAdmin')}/>}/>
          <SettingItem_1.default title={'Support Agent'} subtitle={'Is this role defined as an agent role?'} tooltip={'Role is considered an agent role. Enabling agent views and displaying in agent lists.'} component={<EnableSwitch_1.default stateName={'isAgent_' + this.props.role.get('_id')} label={'Enable'} checked={this.isAgent} onChange={e => this.onEnableSwitchChanged(e, 'isAgent')}/>}/>
          <SettingItem_1.default title={'Enable Hierarchy'} subtitle={'Allow this role to manage resources owned by roles defined under it.'} component={<EnableSwitch_1.default stateName={'hasHierarchy_' + this.props.role.get('_id')} label={'Enable'} checked={this.hasHierarchy} onChange={e => this.onEnableSwitchChanged(e, 'hasHierarchy')}/>}/>
          <permissionGroupPartial_1.default ref={i => (this.ticketPermGroup = i)} title={'Tickets'} role={this.props.role} grants={this.ticketGrants} roleSpecials={PermissionBody_1.mapTicketSpecials()} subtitle={'Ticket Permissions'}/>
          <permissionGroupPartial_1.default ref={i => (this.commentPermGroup = i)} title={'Comments'} role={this.props.role} grants={this.commentGrants} subtitle={'Ticket Comments Permissions'}/>
          <permissionGroupPartial_1.default ref={i => (this.accountPermGroup = i)} title={'Accounts'} role={this.props.role} roleSpecials={PermissionBody_1.mapAccountSpecials()} grants={this.accountGrants} subtitle={'Account Permissions'}/>
          <permissionGroupPartial_1.default ref={i => (this.groupPermGroup = i)} title={'Groups'} role={this.props.role} grants={this.groupGrants} subtitle={'Group Permissions'}/>
          <permissionGroupPartial_1.default ref={i => (this.teamPermGroup = i)} title={'Teams'} role={this.props.role} grants={this.teamGrants} subtitle={'Team Permissions'}/>
          <permissionGroupPartial_1.default ref={i => (this.departmentPermGroup = i)} title={'Departments'} role={this.props.role} grants={this.departmentGrants} subtitle={'Department Permissions'}/>
          <permissionGroupPartial_1.default ref={i => (this.reportPermGroup = i)} title={'Reports'} role={this.props.role} grants={this.reportGrants} subtitle={'Report Permissions'}/>
          <permissionGroupPartial_1.default ref={i => (this.noticePermGroup = i)} title={'Notices'} role={this.props.role} grants={this.noticeGrants} roleSpecials={PermissionBody_1.mapNoticeSpecials()} subtitle={'Notice Permissions'}/>
          <div className={'uk-margin-large-bottom'}>
            <h2 className='text-light'>Danger Zone</h2>
            <div className='danger-zone'>
              <div className='dz-box uk-clearfix'>
                <div className='uk-float-left'>
                  <h5>Delete this permission role?</h5>
                  <p>Once you delete a permission role, there is no going back. Please be certain.</p>
                </div>
                <div className='uk-float-right' style={{ paddingTop: '10px' }}>
                  <Button_1.default text={'Delete'} small={true} style={'danger'} onClick={e => this.showDeletePermissionRole(e)}/>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className='box uk-clearfix'>
              <div className='uk-float-right' style={{ paddingTop: '10px' }}>
                <Button_1.default type={'submit'} style={'success'} waves={true} text={'Save Permissions'}/>
              </div>
            </div>
          </div>
        </form>
      </div>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], PermissionBody.prototype, "isAdmin", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], PermissionBody.prototype, "isAgent", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], PermissionBody.prototype, "hasHierarchy", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], PermissionBody.prototype, "ticketGrants", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], PermissionBody.prototype, "commentGrants", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], PermissionBody.prototype, "accountGrants", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], PermissionBody.prototype, "groupGrants", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], PermissionBody.prototype, "teamGrants", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], PermissionBody.prototype, "departmentGrants", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], PermissionBody.prototype, "reportGrants", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], PermissionBody.prototype, "noticeGrants", void 0);
PermissionBody = PermissionBody_1 = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], PermissionBody);
PermissionBody.propTypes = {
    role: prop_types_1.default.object.isRequired,
    updatePermissions: prop_types_1.default.func.isRequired,
    showModal: prop_types_1.default.func.isRequired
};
exports.default = (0, react_redux_1.connect)(null, { updatePermissions: settings_1.updatePermissions, showModal: common_1.showModal })(PermissionBody);
