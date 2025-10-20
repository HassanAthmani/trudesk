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
 *  Updated:    2/15/19 2:47 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const common_1 = require("actions/common");
const settings_1 = require("actions/settings");
const Button_1 = __importDefault(require("components/Button"));
const SettingItem_1 = __importDefault(require("components/Settings/SettingItem"));
const SingleSelect_1 = __importDefault(require("components/SingleSelect"));
const SplitSettingsPanel_1 = __importDefault(require("components/Settings/SplitSettingsPanel"));
const permissionBody_1 = __importDefault(require("./permissionBody"));
const jquery_1 = __importDefault(require("jquery"));
class PermissionsSettingsContainer extends react_1.default.Component {
    componentDidMount() {
        this.props.fetchRoles();
    }
    getSetting(name) {
        return this.props.settings.getIn(['settings', name, 'value'])
            ? this.props.settings.getIn(['settings', name, 'value'])
            : '';
    }
    onRoleOrderChanged(e) {
        const children = (0, jquery_1.default)(e.target).children('li');
        const arr = [];
        for (let i = 0; i < children.length; i++)
            arr.push((0, jquery_1.default)(children[i]).attr('data-key'));
        this.props.updateRoleOrder({ roleOrder: arr });
    }
    getRoleMenu() {
        if (this.props.roleOrder && this.props.roleOrder.get('order') && this.props.roles) {
            const menu = this.props.roleOrder.get('order').map(o => {
                return this.props.roles.find(v => {
                    return v.get('_id') === o;
                });
            });
            return menu.toArray();
        }
        return [];
    }
    onCreateRoleClicked(e) {
        e.preventDefault();
        this.props.showModal('CREATE_ROLE');
    }
    onDefaultUserRoleChange(e) {
        this.props.updateSetting({ name: 'role:user:default', value: e.target.value, stateName: 'defaultUserRole' });
    }
    render() {
        const mappedRoles = this.props.roles
            .map(role => {
            return { text: role.get('name'), value: role.get('_id') };
        })
            .toArray();
        return (<div className={this.props.active ? '' : 'hide'}>
        <SettingItem_1.default title={'Default New User Role'} subtitle={'Role assigned to users created during sign-up and public tickets'} component={<SingleSelect_1.default items={mappedRoles} defaultValue={this.getSetting('defaultUserRole')} onSelectChange={e => {
                    this.onDefaultUserRoleChange(e);
                }} width={'50%'} showTextbox={false}/>}/>
        <SplitSettingsPanel_1.default title={'Permissions'} tooltip={'Permission order is top down. ex: Admins at top; Users at bottom.'} subtitle={<div>
              Create/Modify Role Permissions{' '}
              <span className={'uk-text-danger'}>Note: Changes take affect after page refresh</span>
            </div>} rightComponent={<Button_1.default text={'Create'} style={'success'} flat={true} waves={true} onClick={e => this.onCreateRoleClicked(e)}/>} menuItems={this.getRoleMenu().map(role => {
                return { key: role.get('_id'), title: role.get('name'), bodyComponent: <permissionBody_1.default role={role}/> };
            })} menuDraggable={true} menuOnDrag={e => {
                this.onRoleOrderChanged(e);
            }}/>
      </div>);
    }
}
PermissionsSettingsContainer.propTypes = {
    active: prop_types_1.default.bool.isRequired,
    roles: prop_types_1.default.object.isRequired,
    roleOrder: prop_types_1.default.object.isRequired,
    settings: prop_types_1.default.object.isRequired,
    fetchRoles: prop_types_1.default.func.isRequired,
    updateRoleOrder: prop_types_1.default.func.isRequired,
    showModal: prop_types_1.default.func.isRequired,
    updateSetting: prop_types_1.default.func.isRequired
};
const mapStateToProps = state => ({
    roles: state.shared.roles,
    roleOrder: state.shared.roleOrder,
    settings: state.settings.settings
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { fetchRoles: common_1.fetchRoles, updateRoleOrder: common_1.updateRoleOrder, showModal: common_1.showModal, updateSetting: settings_1.updateSetting })(PermissionsSettingsContainer);
