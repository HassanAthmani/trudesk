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
 *  Updated:    6/9/19 9:44 PM
 *  Copyright (c) 2014-2019 Trudesk, Inc. All rights reserved.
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
const logger_1 = __importDefault(require("../../logger"));
const axios_1 = __importDefault(require("axios"));
const tickets_1 = require("actions/tickets");
const search_1 = require("actions/search");
const common_1 = require("actions/common");
const PageTitle_1 = __importDefault(require("components/PageTitle"));
const Table_1 = __importDefault(require("components/Table"));
const TableHeader_1 = __importDefault(require("components/Table/TableHeader"));
const TableRow_1 = __importDefault(require("components/Table/TableRow"));
const TitlePagination_1 = __importDefault(require("components/TitlePagination"));
const PageContent_1 = __importDefault(require("components/PageContent"));
const TableCell_1 = __importDefault(require("components/Table/TableCell"));
const PageTitleButton_1 = __importDefault(require("components/PageTitleButton"));
const DropdownTrigger_1 = __importDefault(require("components/Dropdown/DropdownTrigger"));
const Dropdown_1 = __importDefault(require("components/Dropdown"));
const DropdownItem_1 = __importDefault(require("components/Dropdown/DropdownItem"));
const DropdownSeperator_1 = __importDefault(require("components/Dropdown/DropdownSeperator"));
const lib_history_1 = __importDefault(require("lib/lib-history"));
const helpers_1 = __importDefault(require("lib/helpers"));
const animejs_1 = __importDefault(require("animejs"));
const moment_timezone_1 = __importDefault(require("moment-timezone"));
const SearchResults_1 = __importDefault(require("components/SearchResults"));
const TitleContext_1 = __importDefault(require("app/TitleContext"));
const react_helmet_async_1 = require("react-helmet-async");
let TicketsContainer = class TicketsContainer extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.searchTerm = '';
        this.selectedTickets = [];
        (0, mobx_1.makeObservable)(this);
        this.onTicketCreated = this.onTicketCreated.bind(this);
        this.onTicketUpdated = this.onTicketUpdated.bind(this);
        this.onTicketDeleted = this.onTicketDeleted.bind(this);
    }
    componentDidMount() {
        this.props.socket.on('$trudesk:client:ticket:created', this.onTicketCreated);
        this.props.socket.on('$trudesk:client:ticket:updated', this.onTicketUpdated);
        this.props.socket.on('$trudesk:client:ticket:deleted', this.onTicketDeleted);
        this.props.fetchTickets({ limit: 50, page: this.props.page, type: this.props.view, filter: this.props.filter });
    }
    componentDidUpdate() {
        if (this.timeline) {
            this.timeline.pause();
            this.timeline.seek(0);
        }
        animejs_1.default.remove('tr.overdue td');
        this.timeline = animejs_1.default.timeline({
            direction: 'alternate',
            duration: 800,
            autoPlay: false,
            easing: 'steps(1)',
            loop: true,
            backgroundColor: 'blue'
        });
        this.timeline.add({
            targets: 'tr.overdue td',
            backgroundColor: '#b71c1c',
            color: '#ffffff'
        });
        this.timeline.play();
    }
    componentWillUnmount() {
        animejs_1.default.remove('tr.overdue td');
        this.timeline = null;
        this.props.unloadTickets();
        this.props.socket.off('$trudesk:client:ticket:created', this.onTicketCreated);
        this.props.socket.off('$trudesk:client:ticket:updated', this.onTicketUpdated);
        this.props.socket.off('$trudesk:client:ticket:deleted', this.onTicketDeleted);
    }
    onTicketCreated(ticket) {
        if (this.props.page === '0')
            this.props.ticketEvent({ type: 'created', data: ticket });
    }
    onTicketUpdated(data) {
        this.props.ticketUpdated(data);
    }
    onTicketDeleted(id) {
        this.props.ticketEvent({ type: 'deleted', data: id });
    }
    onTicketCheckChanged(e, id) {
        if (e.target.checked)
            this.selectedTickets.push(id);
        else
            this.selectedTickets = (0, lodash_1.without)(this.selectedTickets, id);
        this.selectedTickets = (0, lodash_1.uniq)(this.selectedTickets);
    }
    onSetStatus(status) {
        let statusText = '';
        switch (status) {
            case 0:
                statusText = 'New';
                break;
            case 1:
                statusText = 'Open';
                break;
            case 2:
                statusText = 'Pending';
                break;
            case 3:
                statusText = 'Closed';
        }
        const batch = this.selectedTickets.map(id => {
            return { id, status };
        });
        axios_1.default
            .put(`/api/v2/tickets/batch`, { batch })
            .then(res => {
            if (res.data.success) {
                helpers_1.default.UI.showSnackbar({ text: `Ticket status set to ${statusText}` });
                this._clearChecked();
            }
            else {
                helpers_1.default.UI.showSnackbar('An unknown error occurred.', true);
                logger_1.default.error(res.data.error);
            }
        })
            .catch(error => {
            logger_1.default.error(error);
            helpers_1.default.UI.showSnackbar('An Error occurred. Please check console.', true);
        });
    }
    onDeleteClicked() {
        (0, lodash_1.each)(this.selectedTickets, id => {
            this.props.deleteTicket({ id });
        });
        this._clearChecked();
    }
    onSearchTermChanged(e) {
        this.searchTerm = e.target.value;
        if (this.searchTerm.length > 3) {
            SearchResults_1.default.toggleAnimation(true, true);
            this.props.fetchSearchResults({ term: this.searchTerm });
        }
        else {
            SearchResults_1.default.toggleAnimation(true, false);
        }
    }
    _onSearchFocus(e) {
        if (this.searchTerm.length > 3)
            SearchResults_1.default.toggleAnimation(true, true);
    }
    onSearchKeypress(e) {
        if (this.searchTerm.length > 3)
            this.props.fetchSearchResults({ term: this.searchTerm });
        // e.persist()
        // if (e.charCode === 13) {
        //   const searchString = e.target.value
        //   if (searchString.length < 1) this.props.unloadTickets().then(this.props.fetchTickets({ type: this.props.view }))
        //   else this.props.unloadTickets().then(this.props.fetchTickets({ type: 'search', searchString }))
        // }
    }
    _selectAll() {
        this.selectedTickets = [];
        const checkboxes = this.ticketsTable.querySelectorAll('td > input[type="checkbox"]');
        checkboxes.forEach(item => {
            this.selectedTickets.push(item.dataset.ticket);
            item.checked = true;
        });
        this.selectedTickets = (0, lodash_1.uniq)(this.selectedTickets);
    }
    _clearChecked() {
        this.selectedTickets = [];
        const checkboxes = this.ticketsTable.querySelectorAll('td > input[type="checkbox"]');
        checkboxes.forEach(item => {
            item.checked = false;
        });
        this.selectAllCheckbox.checked = false;
    }
    onSelectAll(e) {
        if (e.target.checked)
            this._selectAll();
        else
            this._clearChecked();
    }
    render() {
        const loadingItems = [];
        for (let i = 0; i < 51; i++) {
            const cells = [];
            for (let k = 0; k < 10; k++) {
                cells.push(<TableCell_1.default key={k} className={'vam'}>
            <div className={'loadingTextAnimation'}/>
          </TableCell_1.default>);
            }
            loadingItems.push(<TableRow_1.default key={Math.random()}>{cells}</TableRow_1.default>);
        }
        const selectAllCheckbox = (<div style={{ marginLeft: 17 }}>
        <input type='checkbox' id={'select_all'} style={{ display: 'none' }} className='svgcheckinput' onChange={e => this.onSelectAll(e)} ref={r => (this.selectAllCheckbox = r)}/>
        <label htmlFor={'select_all'} className='svgcheck'>
          <svg width='16px' height='16px' viewBox='0 0 18 18'>
            <path d='M1,9 L1,3.5 C1,2 2,1 3.5,1 L14.5,1 C16,1 17,2 17,3.5 L17,14.5 C17,16 16,17 14.5,17 L3.5,17 C2,17 1,16 1,14.5 L1,9 Z'/>
            <polyline points='1 9 7 14 15 4'/>
          </svg>
        </label>
      </div>);
        return (<div>
        <TitleContext_1.default.Consumer>
          {({ title }) => (<react_helmet_async_1.Helmet>
              <title>{title} Tickets</title>
            </react_helmet_async_1.Helmet>)}
        </TitleContext_1.default.Consumer>
        <PageTitle_1.default title={'Tickets'} shadow={false} rightComponent={<div>
              <div className={'uk-float-right'}>
                <TitlePagination_1.default limit={50} total={this.props.totalCount} type={this.props.view} prevEnabled={this.props.prevEnabled} nextEnabled={this.props.nextEnabled} currentPage={this.props.page} prevPage={this.props.prevPage} nextPage={this.props.nextPage} filter={this.props.filter}/>
                <PageTitleButton_1.default fontAwesomeIcon={'fa-refresh'} onButtonClick={e => {
                    e.preventDefault();
                    this.props
                        .unloadTickets()
                        .then(this.props.fetchTickets({ type: this.props.view, page: this.props.page }));
                }}/>
                <PageTitleButton_1.default fontAwesomeIcon={'fa-filter'} onButtonClick={e => {
                    e.preventDefault();
                    this.props.showModal('FILTER_TICKET');
                }}/>
                <DropdownTrigger_1.default pos={'bottom-right'} offset={5} extraClass={'uk-float-left'}>
                  <PageTitleButton_1.default fontAwesomeIcon={'fa-tasks'}/>
                  <Dropdown_1.default small={true} width={120}>
                    <DropdownItem_1.default text={'Create'} onClick={() => this.props.showModal('CREATE_TICKET')}/>
                    <DropdownSeperator_1.default />
                    <DropdownItem_1.default text={'Set Open'} onClick={() => this.onSetStatus(1)}/>
                    <DropdownItem_1.default text={'Set Pending'} onClick={() => this.onSetStatus(2)}/>
                    <DropdownItem_1.default text={'Set Closed'} onClick={() => this.onSetStatus(3)}/>
                    {helpers_1.default.canUser('tickets:delete', true) && <DropdownSeperator_1.default />}
                    {helpers_1.default.canUser('tickets:delete', true) && (<DropdownItem_1.default text={'Delete'} extraClass={'text-danger'} onClick={() => this.onDeleteClicked()}/>)}
                  </Dropdown_1.default>
                </DropdownTrigger_1.default>
                <div className={'uk-float-right'}>
                  <div id={'ticket-search-box'} className='search-box uk-float-left nb' style={{ marginTop: 8, paddingLeft: 0 }}>
                    <input type='text' id='tickets_Search' placeholder={'Search'} className={'ticket-top-search'} value={this.searchTerm} onChange={e => this.onSearchTermChanged(e)} onFocus={e => this._onSearchFocus(e)}/>
                  </div>
                </div>
              </div>
              <SearchResults_1.default target={'#ticket-search-box'} ref={r => (this.searchContainer = r)}/>
            </div>}/>
        <PageContent_1.default padding={0} paddingBottom={0} extraClass={'uk-position-relative'}>
          {/*<SpinLoader active={this.props.loading} />*/}
          <Table_1.default tableRef={ref => (this.ticketsTable = ref)} style={{ margin: 0 }} extraClass={'pDataTable'} stickyHeader={true} striped={true} headers={[
                <TableHeader_1.default key={0} width={45} height={50} component={selectAllCheckbox}/>,
                <TableHeader_1.default key={1} width={60} text={'Status'}/>,
                <TableHeader_1.default key={2} width={65} text={'#'}/>,
                <TableHeader_1.default key={3} width={'23%'} text={'Subject'}/>,
                <TableHeader_1.default key={4} width={110} text={'Created'}/>,
                <TableHeader_1.default key={5} width={125} text={'Requester'}/>,
                <TableHeader_1.default key={6} width={175} text={'Customer'}/>,
                <TableHeader_1.default key={7} text={'Assignee'}/>,
                <TableHeader_1.default key={8} width={110} text={'Due Date'}/>,
                <TableHeader_1.default key={9} text={'Updated'}/>
            ]}>
            {!this.props.loading && this.props.tickets.size < 1 && (<TableRow_1.default clickable={false}>
                <TableCell_1.default colSpan={10}>
                  <h5 style={{ margin: 10 }}>No Tickets Found</h5>
                </TableCell_1.default>
              </TableRow_1.default>)}
            {this.props.loading && loadingItems}
            {!this.props.loading &&
                this.props.tickets.map(ticket => {
                    const status = () => {
                        switch (ticket.get('status')) {
                            case 0:
                                return 'new';
                            case 1:
                                return 'open';
                            case 2:
                                return 'pending';
                            case 3:
                                return 'closed';
                        }
                    };
                    const assignee = () => {
                        const a = ticket.get('assignee');
                        return !a ? '--' : a.get('fullname');
                    };
                    const updated = ticket.get('updated')
                        ? helpers_1.default.formatDate(ticket.get('updated'), helpers_1.default.getShortDateFormat()) +
                            ', ' +
                            helpers_1.default.formatDate(ticket.get('updated'), helpers_1.default.getTimeFormat())
                        : '--';
                    const dueDate = ticket.get('dueDate')
                        ? helpers_1.default.formatDate(ticket.get('dueDate'), helpers_1.default.getShortDateFormat())
                        : '--';
                    const isOverdue = () => {
                        if (!this.props.common.viewdata.get('showOverdue') || [2, 3].indexOf(ticket.get('status')) !== -1)
                            return false;
                        const overdueIn = ticket.getIn(['priority', 'overdueIn']);
                        const now = (0, moment_timezone_1.default)();
                        let updated = ticket.get('updated');
                        if (updated)
                            updated = (0, moment_timezone_1.default)(updated);
                        else
                            updated = (0, moment_timezone_1.default)(ticket.get('date'));
                        const timeout = updated.clone().add(overdueIn, 'm');
                        return now.isAfter(timeout);
                    };
                    return (<TableRow_1.default key={ticket.get('_id')} className={`ticket-${status()} ${isOverdue() ? 'overdue' : ''}`} clickable={true} onClick={e => {
                            const td = e.target.closest('td');
                            const input = td.getElementsByTagName('input');
                            if (input.length > 0)
                                return false;
                            lib_history_1.default.push(`/tickets/${ticket.get('uid')}`);
                        }}>
                    <TableCell_1.default className={'ticket-priority nbb vam'} style={{ borderColor: ticket.getIn(['priority', 'htmlColor']), padding: '18px 15px' }}>
                      <input type='checkbox' id={`c_${ticket.get('_id')}`} data-ticket={ticket.get('_id')} style={{ display: 'none' }} onChange={e => this.onTicketCheckChanged(e, ticket.get('_id'))} className='svgcheckinput'/>
                      <label htmlFor={`c_${ticket.get('_id')}`} className='svgcheck'>
                        <svg width='16px' height='16px' viewBox='0 0 18 18'>
                          <path d='M1,9 L1,3.5 C1,2 2,1 3.5,1 L14.5,1 C16,1 17,2 17,3.5 L17,14.5 C17,16 16,17 14.5,17 L3.5,17 C2,17 1,16 1,14.5 L1,9 Z'/>
                          <polyline points='1 9 7 14 15 4'/>
                        </svg>
                      </label>
                    </TableCell_1.default>
                    <TableCell_1.default className={`ticket-status ticket-${status()} vam nbb uk-text-center`}>
                      <span className={'uk-display-inline-block'}>{status()[0].toUpperCase()}</span>
                    </TableCell_1.default>
                    <TableCell_1.default className={'vam nbb'}>{ticket.get('uid')}</TableCell_1.default>
                    <TableCell_1.default className={'vam nbb'}>{ticket.get('subject')}</TableCell_1.default>
                    <TableCell_1.default className={'vam nbb'}>
                      {helpers_1.default.formatDate(ticket.get('date'), helpers_1.default.getShortDateFormat())}
                    </TableCell_1.default>
                    <TableCell_1.default className={'vam nbb'}>{ticket.getIn(['owner', 'fullname'])}</TableCell_1.default>
                    <TableCell_1.default className={'vam nbb'}>{ticket.getIn(['group', 'name'])}</TableCell_1.default>
                    <TableCell_1.default className={'vam nbb'}>{assignee()}</TableCell_1.default>
                    <TableCell_1.default className={'vam nbb'}>{dueDate}</TableCell_1.default>
                    <TableCell_1.default className={'vam nbb'}>{updated}</TableCell_1.default>
                  </TableRow_1.default>);
                })}
          </Table_1.default>
        </PageContent_1.default>
      </div>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], TicketsContainer.prototype, "searchTerm", void 0);
TicketsContainer = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], TicketsContainer);
TicketsContainer.propTypes = {
    socket: prop_types_1.default.object.isRequired,
    view: prop_types_1.default.string.isRequired,
    page: prop_types_1.default.string,
    prevPage: prop_types_1.default.number.isRequired,
    nextPage: prop_types_1.default.number.isRequired,
    prevEnabled: prop_types_1.default.bool.isRequired,
    nextEnabled: prop_types_1.default.bool.isRequired,
    tickets: prop_types_1.default.object.isRequired,
    totalCount: prop_types_1.default.string.isRequired,
    loading: prop_types_1.default.bool.isRequired,
    fetchTickets: prop_types_1.default.func.isRequired,
    deleteTicket: prop_types_1.default.func.isRequired,
    ticketEvent: prop_types_1.default.func.isRequired,
    unloadTickets: prop_types_1.default.func.isRequired,
    ticketUpdated: prop_types_1.default.func.isRequired,
    showModal: prop_types_1.default.func.isRequired,
    fetchSearchResults: prop_types_1.default.func.isRequired,
    common: prop_types_1.default.object.isRequired,
    filter: prop_types_1.default.object
};
TicketsContainer.defaultProps = {
    view: 'active',
    page: '0',
    prevEnabled: true,
    nextEnabled: true
};
const mapStateToProps = state => ({
    tickets: state.ticketsState.tickets,
    totalCount: state.ticketsState.totalCount,
    prevPage: state.ticketsState.prevPage,
    nextPage: state.ticketsState.nextPage,
    loading: state.ticketsState.loading,
    common: state.common,
    socket: state.shared.socket
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, {
    fetchTickets: tickets_1.fetchTickets,
    deleteTicket: tickets_1.deleteTicket,
    ticketEvent: tickets_1.ticketEvent,
    unloadTickets: tickets_1.unloadTickets,
    ticketUpdated: tickets_1.ticketUpdated,
    fetchSearchResults: search_1.fetchSearchResults,
    showModal: common_1.showModal
})(TicketsContainer);
