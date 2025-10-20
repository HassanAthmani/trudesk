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
 *  Updated:    4/12/19 12:20 AM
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
const mobx_1 = require("mobx");
const mobx_react_1 = require("mobx-react");
const accounts_1 = require("actions/accounts");
const groups_1 = require("actions/groups");
const BaseModal_1 = __importDefault(require("containers/Modals/BaseModal"));
const MultiSelect_1 = __importDefault(require("components/MultiSelect"));
const Button_1 = __importDefault(require("components/Button"));
const helpers_1 = __importDefault(require("lib/helpers"));
const jquery_1 = __importDefault(require("jquery"));
const SpinLoader_1 = __importDefault(require("components/SpinLoader"));
let EditGroupModal = class EditGroupModal extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.name = '';
        (0, mobx_1.makeObservable)(this);
    }
    componentDidMount() {
        this.props.fetchAccounts({ type: 'requesters', limit: -1 });
        this.name = this.props.group.name;
        helpers_1.default.UI.inputs();
        helpers_1.default.UI.reRenderInputs();
        helpers_1.default.formvalidator();
    }
    componentDidUpdate() {
        helpers_1.default.UI.reRenderInputs();
    }
    componentWillUnmount() {
        this.props.unloadAccounts();
    }
    onFormSubmit(e) {
        e.preventDefault();
        const $form = (0, jquery_1.default)(e.target);
        if (!$form.isValid(null, null, false))
            return false;
        const payload = {
            _id: this.props.group._id,
            name: this.name,
            members: this.membersSelect.getSelected() || [],
            sendMailTo: this.sendMailToSelect.getSelected() || []
        };
        this.props.updateGroup(payload);
    }
    onInputChange(e) {
        this.name = e.target.value;
    }
    render() {
        const mappedAccounts = this.props.accounts
            .map(account => {
            return { text: account.get('fullname'), value: account.get('_id') };
        })
            .toArray();
        const selectedMembers = this.props.group.members.map(member => {
            return member._id;
        });
        const selectedSendMailTo = this.props.group.sendMailTo.map(member => {
            return member._id;
        });
        return (<BaseModal_1.default>
        <SpinLoader_1.default active={this.props.accountsLoading}/>
        <div className={'mb-25'}>
          <h2>Edit Group</h2>
        </div>
        <form className={'uk-form-stacked'} onSubmit={e => this.onFormSubmit(e)}>
          <div className={'uk-margin-medium-bottom'}>
            <label>Group Name</label>
            <input type='text' className={'md-input'} value={this.name} onChange={e => this.onInputChange(e)} data-validation='length' data-validation-length={'min2'} data-validation-error-msg={'Please enter a valid Group name. (Must contain 2 characters)'}/>
          </div>
          <div className={'uk-margin-medium-bottom'}>
            <label style={{ marginBottom: 5 }}>Group Members</label>
            <MultiSelect_1.default items={mappedAccounts} initialSelected={selectedMembers} onChange={() => { }} ref={r => (this.membersSelect = r)}/>
          </div>
          <div className={'uk-margin-medium-bottom'}>
            <label style={{ marginBottom: 5 }}>Send Notifications To</label>
            <MultiSelect_1.default items={mappedAccounts} initialSelected={selectedSendMailTo} onChange={() => { }} ref={r => (this.sendMailToSelect = r)}/>
          </div>
          <div className='uk-modal-footer uk-text-right'>
            <Button_1.default text={'Close'} flat={true} waves={true} extraClass={'uk-modal-close'}/>
            <Button_1.default text={'Save Group'} flat={true} waves={true} style={'primary'} type={'submit'}/>
          </div>
        </form>
      </BaseModal_1.default>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], EditGroupModal.prototype, "name", void 0);
EditGroupModal = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], EditGroupModal);
EditGroupModal.propTypes = {
    group: prop_types_1.default.object.isRequired,
    accounts: prop_types_1.default.object.isRequired,
    updateGroup: prop_types_1.default.func.isRequired,
    fetchAccounts: prop_types_1.default.func.isRequired,
    unloadAccounts: prop_types_1.default.func.isRequired,
    accountsLoading: prop_types_1.default.bool.isRequired
};
const mapStateToProps = state => ({
    accounts: state.accountsState.accounts,
    accountsLoading: state.accountsState.loading
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { updateGroup: groups_1.updateGroup, fetchAccounts: accounts_1.fetchAccounts, unloadAccounts: accounts_1.unloadAccounts })(EditGroupModal);
