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
 *  Updated:    5/18/19 1:19 AM
 *  Copyright (c) 2014-2019 Trudesk, Inc. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const lodash_1 = require("lodash");
const react_redux_1 = require("react-redux");
const common_1 = require("actions/common");
const groups_1 = require("actions/groups");
const accounts_1 = require("actions/accounts");
const tickets_1 = require("actions/tickets");
const BaseModal_1 = __importDefault(require("containers/Modals/BaseModal"));
const SingleSelect_1 = __importDefault(require("components/SingleSelect"));
const Button_1 = __importDefault(require("components/Button"));
const helpers_1 = __importDefault(require("lib/helpers"));
class FilterTicketsModal extends react_1.default.Component {
    constructor(props) {
        super(props);
    }
    componentDidMount() {
        helpers_1.default.UI.inputs();
        this.props.fetchGroups();
        this.props.fetchAccounts({ page: 0, limit: -1, type: 'agents', showDeleted: false });
        this.props.getTagsWithPage({ limit: -1 });
        this.props.fetchTicketTypes();
    }
    componentDidUpdate() {
        helpers_1.default.UI.reRenderInputs();
    }
    componentWillUnmount() {
        this.props.unloadGroups();
        this.props.unloadAccounts();
    }
    onSubmit(e) {
        e.preventDefault();
        const startDate = e.target.filterDate_Start.value;
        const endDate = e.target.filterDate_End.value;
        const subject = e.target.subject.value;
        const statuses = this.statusSelect.value;
        const tags = this.tagsSelect.value;
        const types = this.typesSelect.value;
        const groups = this.groupSelect.value;
        const assignees = this.assigneeSelect.value;
        let queryString = '?f=1';
        if (startDate)
            queryString += `&ds=${startDate}`;
        if (endDate)
            queryString += `&de=${endDate}`;
        if (subject)
            queryString += `&fs=${subject}`;
        (0, lodash_1.each)(statuses, i => {
            queryString += `&st=${i}`;
        });
        (0, lodash_1.each)(types, i => {
            queryString += `&tt=${i}`;
        });
        (0, lodash_1.each)(tags, i => {
            queryString += `&tag=${i}`;
        });
        (0, lodash_1.each)(groups, i => {
            queryString += `&gp=${i}`;
        });
        (0, lodash_1.each)(assignees, i => {
            queryString += `&au=${i}`;
        });
        History.pushState(null, null, `/tickets/filter/${queryString}&r=${Math.floor(Math.random() * (99999 - 1 + 1)) + 1}`);
        this.props.hideModal();
    }
    render() {
        const statuses = [
            { text: 'New', value: '0' },
            { text: 'Open', value: '1' },
            { text: 'Pending', value: '2' },
            { text: 'Closed', value: '3' }
        ];
        const tags = this.props.ticketTags
            .map(t => {
            return { text: t.get('name'), value: t.get('_id') };
        })
            .toArray();
        const types = this.props.ticketTypes
            .map(t => {
            return { text: t.get('name'), value: t.get('_id') };
        })
            .toArray();
        const groups = this.props.groupsState.groups
            .map(g => {
            return { text: g.get('name'), value: g.get('_id') };
        })
            .toArray();
        const assignees = this.props.accountsState.accounts
            .map(a => {
            return { text: a.get('fullname'), value: a.get('_id') };
        })
            .toArray();
        return (<BaseModal_1.default options={{ bgclose: false }}>
        <h2 style={{ marginBottom: 20 }}>Ticket Filter</h2>
        <form className={'uk-form-stacked'} onSubmit={e => this.onSubmit(e)}>
          <div className='uk-margin-medium-bottom'>
            <label>Subject</label>
            <input type='text' name={'subject'} className={'md-input'}/>
          </div>
          <div className='uk-grid uk-grid-collapse uk-margin-small-bottom'>
            <div className='uk-width-1-2' style={{ padding: '0 15px 0 0' }}>
              <label htmlFor='filterDate_Start' className='uk-form-label nopadding nomargin'>
                Date Start
              </label>
              <input id='filterDate_Start' className='md-input' name='filterDate_Start' type='text' data-uk-datepicker={"{format:'" + helpers_1.default.getShortDateFormat() + "'}"}/>
            </div>
            <div className='uk-width-1-2' style={{ padding: '0 0 0 15px' }}>
              <label htmlFor='filterDate_End' className='uk-form-label nopadding nomargin'>
                Date End
              </label>
              <input id='filterDate_End' className='md-input' name='filterDate_End' type='text' data-uk-datepicker={"{format:'" + helpers_1.default.getShortDateFormat() + "'}"}/>
            </div>
          </div>
          <div className='uk-grid uk-grid-collapse uk-margin-small-bottom'>
            <div className='uk-width-1-1'>
              <label htmlFor='filterStatus' className='uk-form-label' style={{ paddingBottom: 0, marginBottom: 0 }}>
                Status
              </label>
              <SingleSelect_1.default items={statuses} showTextbox={false} multiple={true} ref={r => (this.statusSelect = r)}/>
            </div>
          </div>
          <div className='uk-grid uk-grid-collapse uk-margin-small-bottom'>
            <div className='uk-width-1-1'>
              <label htmlFor='filterStatus' className='uk-form-label' style={{ paddingBottom: 0, marginBottom: 0 }}>
                Ticket Tags
              </label>
              <SingleSelect_1.default items={tags} showTextbox={true} multiple={true} ref={r => (this.tagsSelect = r)}/>
            </div>
          </div>
          <div className='uk-grid uk-grid-collapse uk-margin-small-bottom'>
            <div className='uk-width-1-1'>
              <label htmlFor='filterStatus' className='uk-form-label' style={{ paddingBottom: 0, marginBottom: 0 }}>
                Ticket Type
              </label>
              <SingleSelect_1.default items={types} showTextbox={false} multiple={true} ref={r => (this.typesSelect = r)}/>
            </div>
          </div>
          <div className='uk-grid uk-grid-collapse uk-margin-small-bottom'>
            <div className='uk-width-1-1'>
              <label htmlFor='filterStatus' className='uk-form-label' style={{ paddingBottom: 0, marginBottom: 0 }}>
                Assignee
              </label>
              <SingleSelect_1.default items={assignees} showTextbox={false} multiple={true} ref={r => (this.assigneeSelect = r)}/>
            </div>
          </div>
          <div className='uk-grid uk-grid-collapse uk-margin-small-bottom'>
            <div className='uk-width-1-1'>
              <label htmlFor='filterStatus' className='uk-form-label' style={{ paddingBottom: 0, marginBottom: 0 }}>
                Groups
              </label>
              <SingleSelect_1.default items={groups} showTextbox={false} multiple={true} ref={r => (this.groupSelect = r)}/>
            </div>
          </div>
          <div className='uk-modal-footer uk-text-right'>
            <Button_1.default text={'Cancel'} flat={true} waves={true} extraClass={'uk-modal-close'}/>
            <Button_1.default text={'Apply Filter'} style={'primary'} flat={false} type={'submit'}/>
          </div>
        </form>
      </BaseModal_1.default>);
    }
}
FilterTicketsModal.propTypes = {
    viewdata: prop_types_1.default.object.isRequired,
    groupsState: prop_types_1.default.object.isRequired,
    accountsState: prop_types_1.default.object.isRequired,
    hideModal: prop_types_1.default.func.isRequired,
    fetchGroups: prop_types_1.default.func.isRequired,
    unloadGroups: prop_types_1.default.func.isRequired,
    fetchAccounts: prop_types_1.default.func.isRequired,
    unloadAccounts: prop_types_1.default.func.isRequired,
    getTagsWithPage: prop_types_1.default.func.isRequired,
    ticketTags: prop_types_1.default.object.isRequired,
    fetchTicketTypes: prop_types_1.default.func.isRequired,
    ticketTypes: prop_types_1.default.object.isRequired
};
const mapStateToProps = state => ({
    viewdata: state.common.viewdata,
    groupsState: state.groupsState,
    accountsState: state.accountsState,
    ticketTags: state.tagsSettings.tags,
    ticketTypes: state.ticketsState.types
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, {
    hideModal: common_1.hideModal,
    fetchGroups: groups_1.fetchGroups,
    unloadGroups: groups_1.unloadGroups,
    fetchAccounts: accounts_1.fetchAccounts,
    unloadAccounts: accounts_1.unloadAccounts,
    getTagsWithPage: tickets_1.getTagsWithPage,
    fetchTicketTypes: tickets_1.fetchTicketTypes
})(FilterTicketsModal);
