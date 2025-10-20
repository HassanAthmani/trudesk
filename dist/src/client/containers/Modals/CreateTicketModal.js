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
 *  Updated:    2/10/19 3:06 AM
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
const lodash_1 = require("lodash");
const axios_1 = __importDefault(require("axios"));
const logger_1 = __importDefault(require("../../logger"));
const tickets_1 = require("actions/tickets");
const groups_1 = require("actions/groups");
const accounts_1 = require("actions/accounts");
const jquery_1 = __importDefault(require("jquery"));
const helpers_1 = __importDefault(require("lib/helpers"));
const BaseModal_1 = __importDefault(require("containers/Modals/BaseModal"));
const Grid_1 = __importDefault(require("components/Grid"));
const GridItem_1 = __importDefault(require("components/Grid/GridItem"));
const SingleSelect_1 = __importDefault(require("components/SingleSelect"));
const SpinLoader_1 = __importDefault(require("components/SpinLoader"));
const Button_1 = __importDefault(require("components/Button"));
const EasyMDE_1 = __importDefault(require("components/EasyMDE"));
let CreateTicketModal = class CreateTicketModal extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.priorities = [];
        this.allAccounts = this.props.accounts || [];
        this.groupAccounts = [];
        this.selectedPriority = '';
        this.issueText = '';
        (0, mobx_1.makeObservable)(this);
    }
    componentDidMount() {
        this.props.fetchTicketTypes();
        this.props.getTagsWithPage({ limit: -1 });
        this.props.fetchGroups();
        this.props.fetchAccountsCreateTicket({ type: 'all', limit: 1000 });
        helpers_1.default.UI.inputs();
        helpers_1.default.formvalidator();
        this.defaultTicketTypeWatcher = (0, mobx_1.when)(() => this.props.viewdata.get('defaultTicketType'), () => {
            this.priorities = (0, lodash_1.orderBy)(this.props.viewdata.toJS().defaultTicketType.priorities, ['migrationNum']);
            this.selectedPriority = (0, lodash_1.head)(this.priorities) ? (0, lodash_1.head)(this.priorities)._id : '';
        });
    }
    componentDidUpdate() { }
    componentWillUnmount() {
        if (this.defaultTicketTypeWatcher)
            this.defaultTicketTypeWatcher();
    }
    onTicketTypeSelectChange(e) {
        this.priorityWrapper.classList.add('hide');
        this.priorityLoader.classList.remove('hide');
        axios_1.default
            .get(`/api/v1/tickets/type/${e.target.value}`)
            .then(res => {
            const type = res.data.type;
            if (type && type.priorities) {
                this.priorities = (0, lodash_1.orderBy)(type.priorities, ['migrationNum']);
                this.selectedPriority = (0, lodash_1.head)((0, lodash_1.orderBy)(type.priorities, ['migrationNum']))
                    ? (0, lodash_1.head)((0, lodash_1.orderBy)(type.priorities, ['migrationNum']))._id
                    : '';
                setTimeout(() => {
                    this.priorityLoader.classList.add('hide');
                    this.priorityWrapper.classList.remove('hide');
                }, 500);
            }
        })
            .catch(error => {
            this.priorityLoader.classList.add('hide');
            logger_1.default.error(error);
            helpers_1.default.UI.showSnackbar(`Error: ${error.response.data.error}`);
        });
    }
    onPriorityRadioChange(e) {
        this.selectedPriority = e.target.value;
    }
    onFormSubmit(e) {
        e.preventDefault();
        const $form = (0, jquery_1.default)(e.target);
        const data = {};
        if (this.issueText.length < 1)
            return;
        const allowAgentUserTickets = this.props.viewdata.get('ticketSettings').get('allowAgentUserTickets') &&
            (this.props.shared.sessionUser.role.isAdmin || this.props.shared.sessionUser.role.isAgent);
        const minIssueLength = this.props.viewdata.get('ticketSettings').get('minIssue');
        let $mdeError;
        const $issueTextbox = (0, jquery_1.default)(this.issueMde.element);
        const $errorBorderWrap = $issueTextbox.parents('.error-border-wrap');
        if (this.issueText.length < minIssueLength) {
            $errorBorderWrap.css({ border: '1px solid #E74C3C' });
            const mdeError = (0, jquery_1.default)(`<div class="mde-error uk-float-left uk-text-left">Please enter a valid issue. Issue must contain at least ${minIssueLength} characters</div>`);
            $mdeError = $issueTextbox.siblings('.editor-statusbar').find('.mde-error');
            if ($mdeError.length < 1)
                $issueTextbox.siblings('.editor-statusbar').prepend(mdeError);
            return;
        }
        $errorBorderWrap.css('border', 'none');
        $mdeError = $issueTextbox.parent().find('.mde-error');
        if ($mdeError.length > 0)
            $mdeError.remove();
        if (!$form.isValid(null, null, false))
            return true;
        if (allowAgentUserTickets)
            data.owner = this.ownerSelect.value;
        data.subject = e.target.subject.value;
        data.group = this.groupSelect.value;
        data.type = this.typeSelect.value;
        data.tags = this.tagSelect.value;
        data.priority = this.selectedPriority;
        data.issue = this.issueMde.easymde.value();
        data.socketid = this.props.socket.io.engine.id;
        this.props.createTicket(data);
    }
    onGroupSelectChange(e) {
        // this.groupAccounts = this.props.groups
        //   .filter(grp => grp.get('_id') === e.target.value)
        //   .first()
        //   .get('members')
        //   .map(a => {
        //     return { text: a.get('fullname'), value: a.get('_id') }
        //   })
        //   .toArray()
    }
    render() {
        const { shared, viewdata } = this.props;
        const allowAgentUserTickets = viewdata.get('ticketSettings').get('allowAgentUserTickets') &&
            (shared.sessionUser.role.isAdmin || shared.sessionUser.role.isAgent);
        const mappedAccounts = this.props.accounts
            .map(a => {
            return { text: a.get('fullname'), value: a.get('_id') };
        })
            .toArray();
        const mappedGroups = this.props.groups
            .map(grp => {
            return { text: grp.get('name'), value: grp.get('_id') };
        })
            .toArray();
        const mappedTicketTypes = this.props.ticketTypes.toArray().map(type => {
            return { text: type.get('name'), value: type.get('_id') };
        });
        const mappedTicketTags = this.props.ticketTags.toArray().map(tag => {
            return { text: tag.get('name'), value: tag.get('_id') };
        });
        return (<BaseModal_1.default {...this.props} options={{ bgclose: false }}>
        <form className={'uk-form-stacked'} onSubmit={e => this.onFormSubmit(e)}>
          <div className='uk-margin-medium-bottom'>
            <label>Subject</label>
            <input type='text' name={'subject'} className={'md-input'} data-validation='length' data-validation-length={`min${viewdata.get('ticketSettings').get('minSubject')}`} data-validation-error-msg={`Please enter a valid Subject. Subject must contain at least ${viewdata
                .get('ticketSettings')
                .get('minSubject')} characters.`}/>
          </div>
          <div className='uk-margin-medium-bottom'>
            <Grid_1.default>
              {allowAgentUserTickets && (<GridItem_1.default width={'1-3'}>
                  <label className={'uk-form-label'}>Owner</label>
                  <SingleSelect_1.default showTextbox={true} items={mappedAccounts} defaultValue={this.props.shared.sessionUser._id} width={'100%'} ref={i => (this.ownerSelect = i)}/>
                </GridItem_1.default>)}
              <GridItem_1.default width={allowAgentUserTickets ? '2-3' : '1-1'}>
                <label className={'uk-form-label'}>Group</label>
                <SingleSelect_1.default showTextbox={false} items={mappedGroups} defaultValue={(0, lodash_1.head)(mappedGroups) ? (0, lodash_1.head)(mappedGroups).value : ''} onSelectChange={e => this.onGroupSelectChange(e)} width={'100%'} ref={i => (this.groupSelect = i)}/>
              </GridItem_1.default>
            </Grid_1.default>
          </div>
          <div className='uk-margin-medium-bottom'>
            <Grid_1.default>
              <GridItem_1.default width={'1-3'}>
                <label className={'uk-form-label'}>Type</label>
                <SingleSelect_1.default showTextbox={false} items={mappedTicketTypes} width={'100%'} defaultValue={this.props.viewdata.get('defaultTicketType').get('_id')} onSelectChange={e => {
                this.onTicketTypeSelectChange(e);
            }} ref={i => (this.typeSelect = i)}/>
              </GridItem_1.default>
              <GridItem_1.default width={'2-3'}>
                <label className={'uk-form-label'}>Tags</label>
                <SingleSelect_1.default showTextbox={false} items={mappedTicketTags} width={'100%'} multiple={true} ref={i => (this.tagSelect = i)}/>
              </GridItem_1.default>
            </Grid_1.default>
          </div>
          <div className='uk-margin-medium-bottom'>
            <label className={'uk-form-label'}>Priority</label>
            <div ref={i => (this.priorityLoader = i)} style={{ height: '32px', width: '32px', position: 'relative' }} className={'hide'}>
              <SpinLoader_1.default style={{ background: 'transparent' }} spinnerStyle={{ width: '24px', height: '24px' }} active={true}/>
            </div>
            <div ref={i => (this.priorityWrapper = i)} className={'uk-clearfix'}>
              {this.priorities.map(priority => {
                return (<div key={priority._id} className={'uk-float-left'}>
                    <span className={'icheck-inline'}>
                      <input id={'p___' + priority._id} name={'priority'} type='radio' className={'with-gap'} value={priority._id} onChange={e => {
                        this.onPriorityRadioChange(e);
                    }} checked={this.selectedPriority === priority._id} data-md-icheck/>
                      <label htmlFor={'p___' + priority._id} className={'mb-10 inline-label'}>
                        <span className='uk-badge' style={{ backgroundColor: priority.htmlColor }}>
                          {priority.name}
                        </span>
                      </label>
                    </span>
                  </div>);
            })}
            </div>
          </div>
          <div className='uk-margin-medium-bottom'>
            <span>Description</span>
            <div className='error-border-wrap uk-clearfix'>
              <EasyMDE_1.default ref={i => (this.issueMde = i)} onChange={val => (this.issueText = val)} allowImageUpload={true} inlineImageUploadUrl={'/tickets/uploadmdeimage'} inlineImageUploadHeaders={{ ticketid: 'uploads' }}/>
            </div>
            <span style={{ marginTop: '6px', display: 'inline-block', fontSize: '11px' }} className={'uk-text-muted'}>
              Please try to be as specific as possible. Please include any details you think may be relevant, such as
              {/* eslint-disable-next-line react/no-unescaped-entities */}
              troubleshooting steps you've taken.
            </span>
          </div>
          <div className='uk-modal-footer uk-text-right'>
            <Button_1.default text={'Cancel'} flat={true} waves={true} extraClass={'uk-modal-close'}/>
            <Button_1.default text={'Create'} style={'primary'} flat={true} type={'submit'}/>
          </div>
        </form>
      </BaseModal_1.default>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], CreateTicketModal.prototype, "priorities", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], CreateTicketModal.prototype, "allAccounts", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], CreateTicketModal.prototype, "groupAccounts", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], CreateTicketModal.prototype, "selectedPriority", void 0);
CreateTicketModal = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], CreateTicketModal);
CreateTicketModal.propTypes = {
    shared: prop_types_1.default.object.isRequired,
    socket: prop_types_1.default.object.isRequired,
    viewdata: prop_types_1.default.object.isRequired,
    ticketTypes: prop_types_1.default.object.isRequired,
    priorities: prop_types_1.default.object.isRequired,
    ticketTags: prop_types_1.default.object.isRequired,
    accounts: prop_types_1.default.object.isRequired,
    groups: prop_types_1.default.object.isRequired,
    createTicket: prop_types_1.default.func.isRequired,
    fetchTicketTypes: prop_types_1.default.func.isRequired,
    getTagsWithPage: prop_types_1.default.func.isRequired,
    fetchGroups: prop_types_1.default.func.isRequired,
    fetchAccountsCreateTicket: prop_types_1.default.func.isRequired
};
const mapStateToProps = state => ({
    shared: state.shared,
    socket: state.shared.socket,
    viewdata: state.common.viewdata,
    ticketTypes: state.ticketsState.types,
    priorities: state.ticketsState.priorities,
    ticketTags: state.tagsSettings.tags,
    groups: state.groupsState.groups,
    accounts: state.accountsState.accountsCreateTicket
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, {
    createTicket: tickets_1.createTicket,
    fetchTicketTypes: tickets_1.fetchTicketTypes,
    getTagsWithPage: tickets_1.getTagsWithPage,
    fetchGroups: groups_1.fetchGroups,
    fetchAccountsCreateTicket: accounts_1.fetchAccountsCreateTicket
})(CreateTicketModal);
