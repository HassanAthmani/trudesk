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
 *  Updated:    6/21/19 9:32 AM
 *  Copyright (c) 2014-2019 Trudesk, Inc. All rights reserved.
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importStar(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const mobx_1 = require("mobx");
const mobx_react_1 = require("mobx-react");
const SessionContext_1 = require("app/SessionContext");
const sortBy_1 = __importDefault(require("lodash/sortBy"));
const union_1 = __importDefault(require("lodash/union"));
const tickets_1 = require("actions/tickets");
const groups_1 = require("actions/groups");
const common_1 = require("actions/common");
const socketEventConsts_1 = require("serverSocket/socketEventConsts");
const AssigneeDropdownPartial_1 = __importDefault(require("containers/Tickets/AssigneeDropdownPartial"));
const Avatar_1 = __importDefault(require("components/Avatar/Avatar"));
const CommentNotePartial_1 = __importDefault(require("containers/Tickets/CommentNotePartial"));
const DatePicker_1 = __importDefault(require("components/DatePicker"));
const EasyMDE_1 = __importDefault(require("components/EasyMDE"));
const IssuePartial_1 = __importDefault(require("containers/Tickets/IssuePartial"));
const OffCanvasEditor_1 = __importDefault(require("components/OffCanvasEditor"));
const PDropdownTrigger_1 = __importDefault(require("components/PDropdown/PDropdownTrigger"));
const StatusSelector_1 = __importDefault(require("containers/Tickets/StatusSelector"));
const TruTabSection_1 = __importDefault(require("components/TruTabs/TruTabSection"));
const TruTabSelector_1 = __importDefault(require("components/TruTabs/TruTabSelector"));
const TruTabSelectors_1 = __importDefault(require("components/TruTabs/TruTabSelectors"));
const TruTabWrapper_1 = __importDefault(require("components/TruTabs/TruTabWrapper"));
const axios_1 = __importDefault(require("api/axios"));
const lib_history_1 = __importDefault(require("lib/lib-history"));
const helpers_1 = __importDefault(require("lib/helpers"));
const logger_1 = __importDefault(require("../../logger"));
const uikit_1 = __importDefault(require("uikit"));
const moment_1 = __importDefault(require("moment"));
const SpinLoader_1 = __importDefault(require("components/SpinLoader"));
const react_helmet_async_1 = require("react-helmet-async");
const TitleContext_1 = __importDefault(require("app/TitleContext"));
const fetchTicket = parent => {
    axios_1.default
        .get(`/api/v2/tickets/${parent.props.ticketUid}`)
        .then(res => {
        // setTimeout(() => {
        parent.ticket = res.data.ticket;
        parent.isSubscribed =
            parent.ticket && parent.ticket.subscribers.findIndex(i => i._id === parent.props.shared.sessionUser._id) !== -1;
        // }, 3000)
    })
        .catch(error => {
        if (error.response.status === 404)
            helpers_1.default.UI.showSnackbar('404: Ticket not found', true);
        if (error.response.status === 403 || error.response.status === 404) {
            lib_history_1.default.push('/tickets');
        }
        logger_1.default.error(error);
    });
};
const showPriorityConfirm = () => {
    uikit_1.default.modal.confirm('Selected Priority does not exist for this ticket type. Priority has reset to the default for this type.' +
        '<br><br><strong>Please select a new priority</strong>', () => { }, { cancelButtonClass: 'uk-hidden' });
};
let SingleTicketContainer = class SingleTicketContainer extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.ticket = null;
        this.isSubscribed = false;
        this.assigneeDropdownPartial = (0, react_1.createRef)();
        (0, mobx_1.makeObservable)(this);
        this.onUpdateTicket = this.onUpdateTicket.bind(this);
        this.onSocketUpdateComments = this.onSocketUpdateComments.bind(this);
        this.onUpdateTicketNotes = this.onUpdateTicketNotes.bind(this);
        this.onUpdateAssignee = this.onUpdateAssignee.bind(this);
        this.onUpdateTicketType = this.onUpdateTicketType.bind(this);
        this.onUpdateTicketPriority = this.onUpdateTicketPriority.bind(this);
        this.onUpdateTicketGroup = this.onUpdateTicketGroup.bind(this);
        this.onUpdateTicketDueDate = this.onUpdateTicketDueDate.bind(this);
        this.onUpdateTicketTags = this.onUpdateTicketTags.bind(this);
    }
    get notesTagged() {
        this.ticket.notes.forEach(i => (i.isNote = true));
        return this.ticket.notes;
    }
    get commentsAndNotes() {
        if (!this.ticket)
            return [];
        if (!helpers_1.default.canUser('tickets:notes', true)) {
            return (0, sortBy_1.default)(this.ticket.comments, 'date');
        }
        let commentsAndNotes = (0, union_1.default)(this.ticket.comments, this.notesTagged);
        commentsAndNotes = (0, sortBy_1.default)(commentsAndNotes, 'date');
        return commentsAndNotes;
    }
    get hasCommentsOrNotes() {
        if (!this.ticket)
            return false;
        return this.ticket.comments.length > 0 || this.ticket.notes.length > 0;
    }
    componentDidMount() {
        this.props.socket.on(socketEventConsts_1.TICKETS_UPDATE, this.onUpdateTicket);
        this.props.socket.on(socketEventConsts_1.TICKETS_ASSIGNEE_UPDATE, this.onUpdateAssignee);
        this.props.socket.on(socketEventConsts_1.TICKETS_UI_TYPE_UPDATE, this.onUpdateTicketType);
        this.props.socket.on(socketEventConsts_1.TICKETS_UI_PRIORITY_UPDATE, this.onUpdateTicketPriority);
        this.props.socket.on(socketEventConsts_1.TICKETS_UI_GROUP_UPDATE, this.onUpdateTicketGroup);
        this.props.socket.on(socketEventConsts_1.TICKETS_UI_DUEDATE_UPDATE, this.onUpdateTicketDueDate);
        this.props.socket.on(socketEventConsts_1.TICKETS_UI_TAGS_UPDATE, this.onUpdateTicketTags);
        fetchTicket(this);
        this.props.fetchTicketTypes();
        this.props.fetchGroups();
    }
    componentDidUpdate() {
        helpers_1.default.resizeFullHeight();
        helpers_1.default.setupScrollers();
    }
    componentWillUnmount() {
        this.props.socket.off(socketEventConsts_1.TICKETS_UPDATE, this.onUpdateTicket);
        this.props.socket.off(socketEventConsts_1.TICKETS_ASSIGNEE_UPDATE, this.onUpdateAssignee);
        this.props.socket.off(socketEventConsts_1.TICKETS_UI_TYPE_UPDATE, this.onUpdateTicketType);
        this.props.socket.off(socketEventConsts_1.TICKETS_UI_PRIORITY_UPDATE, this.onUpdateTicketPriority);
        this.props.socket.off(socketEventConsts_1.TICKETS_UI_GROUP_UPDATE, this.onUpdateTicketGroup);
        this.props.socket.off(socketEventConsts_1.TICKETS_UI_DUEDATE_UPDATE, this.onUpdateTicketDueDate);
        this.props.socket.off(socketEventConsts_1.TICKETS_UI_TAGS_UPDATE, this.onUpdateTicketTags);
        this.props.unloadGroups();
    }
    onUpdateTicket(data) {
        if (this.ticket._id === data._id) {
            this.ticket = data;
        }
    }
    onSocketUpdateComments(data) {
        if (this.ticket._id === data._id)
            this.ticket.comments = data.comments;
    }
    onUpdateTicketNotes(data) {
        if (this.ticket._id === data._id)
            this.ticket.notes = data.notes;
    }
    onUpdateAssignee(data) {
        if (this.ticket._id === data._id) {
            this.ticket.assignee = data.assignee;
            if (this.ticket.assignee && this.ticket.assignee._id === this.props.shared.sessionUser._id)
                this.isSubscribed = true;
        }
    }
    onUpdateTicketType(data) {
        if (this.ticket._id === data._id)
            this.ticket.type = data.type;
    }
    onUpdateTicketPriority(data) {
        if (this.ticket._id === data._id)
            this.ticket.priority = data.priority;
    }
    onUpdateTicketGroup(data) {
        if (this.ticket._id === data._id)
            this.ticket.group = data.group;
    }
    onUpdateTicketDueDate(data) {
        if (this.ticket._id === data._id)
            this.ticket.dueDate = data.dueDate;
    }
    onUpdateTicketTags(data) {
        if (this.ticket._id === data._id)
            this.ticket.tags = data.tags;
    }
    onCommentNoteSubmit(e, type) {
        e.preventDefault();
        const isNote = type === 'note';
        axios_1.default
            .post(`/api/v2/tickets/add${isNote ? 'note' : 'comment'}`, {
            _id: !isNote && this.ticket._id,
            comment: !isNote && this.commentMDE.getEditorText(),
            ticketid: isNote && this.ticket._id,
            note: isNote && this.noteMDE.getEditorText()
        })
            .then(res => {
            if (res && res.data && res.data.success) {
                if (isNote) {
                    this.ticket.notes = res.data.ticket.notes;
                    this.noteMDE.setEditorText('');
                }
                else {
                    this.ticket.comments = res.data.ticket.comments;
                    this.commentMDE.setEditorText('');
                }
                helpers_1.default.scrollToBottom('.page-content-right', true);
                this.ticket.history = res.data.ticket.history;
            }
        })
            .catch(error => {
            logger_1.default.error(error);
            if (error.response) {
                logger_1.default.error(error.response);
                helpers_1.default.UI.showSnackbar(error.response, true);
            }
        });
    }
    onSubscriberChanged(e) {
        axios_1.default
            .put(`/api/v2/tickets/${this.ticket._id}/subscribe`, {
            user: this.props.shared.sessionUser._id,
            subscribe: e.target.checked
        })
            .then(res => {
            if (res.data.success && res.data.ticket) {
                this.ticket.subscribers = res.data.ticket.subscribers;
                this.isSubscribed = this.ticket.subscribers.findIndex(i => i._id === this.props.shared.sessionUser._id) !== -1;
            }
        })
            .catch(error => {
            logger_1.default.error(error.response || error);
        });
    }
    transferToThirdParty(e) {
        this.props.transferToThirdParty({ uid: this.ticket.uid });
    }
    render() {
        const mappedGroups = this.props.groupsState
            ? this.props.groupsState.groups.map(group => {
                return { text: group.get('name'), value: group.get('_id') };
            })
            : [];
        const mappedTypes = this.props.ticketTypes
            ? this.props.ticketTypes.map(type => {
                return { text: type.get('name'), value: type.get('_id'), raw: type.toJS() };
            })
            : [];
        // Perms
        const hasTicketUpdate = this.ticket && this.ticket.status !== 3 && helpers_1.default.canUser('tickets:update');
        const hasTicketStatusUpdate = () => {
            const isAgent = this.props.sessionUser ? this.props.sessionUser.role.isAgent : false;
            const isAdmin = this.props.sessionUser ? this.props.sessionUser.role.isAdmin : false;
            if (isAgent || isAdmin) {
                return helpers_1.default.canUser('tickets:update');
            }
            else {
                if (!this.ticket || !this.props.sessionUser)
                    return false;
                return helpers_1.default.hasPermOverRole(this.ticket.owner.role, this.props.sessionUser.role, 'tickets:update', false);
            }
        };
        return (<div className={'uk-clearfix uk-position-relative'} style={{ width: '100%', height: '100vh' }}>
        <TitleContext_1.default.Consumer>
          {({ title }) => (<react_helmet_async_1.Helmet>
              <title>{`${title} Ticket ${this.ticket ? this.ticket.uid : ''}`}</title>
            </react_helmet_async_1.Helmet>)}
        </TitleContext_1.default.Consumer>

        {!this.ticket && <SpinLoader_1.default active={true}/>}
        {this.ticket && (<react_1.Fragment>
            <div className={'page-content'}>
              <div className='uk-float-left page-title page-title-small noshadow nopadding relative' style={{ width: 360, maxWidth: 360, minWidth: 360 }}>
                <div className='page-title-border-right relative' style={{ padding: '0 30px' }}>
                  <p>Ticket #{this.ticket.uid}</p>
                  <StatusSelector_1.default ticketId={this.ticket._id} status={this.ticket.status} socket={this.props.socket} onStatusChange={status => (this.ticket.status = status)} hasPerm={hasTicketStatusUpdate()}/>
                </div>
                {/*  Left Side */}
                <div className='page-content-left full-height scrollable'>
                  <div className='ticket-details-wrap uk-position-relative uk-clearfix'>
                    <div className='ticket-assignee-wrap uk-clearfix' style={{ paddingRight: 30 }}>
                      <h4>Assignee</h4>
                      <div className='ticket-assignee uk-clearfix'>
                        {hasTicketUpdate && (<a role='button' title='Set Assignee' style={{ float: 'left' }} className='relative no-ajaxy' onClick={() => this.props.socket.emit(socketEventConsts_1.TICKETS_ASSIGNEE_LOAD)}>
                            <PDropdownTrigger_1.default target={this.assigneeDropdownPartial}>
                              <Avatar_1.default image={this.ticket.assignee && this.ticket.assignee.image} showOnlineBubble={this.ticket.assignee !== undefined} userId={this.ticket.assignee && this.ticket.assignee._id}/>
                              <span className='drop-icon material-icons'>keyboard_arrow_down</span>
                            </PDropdownTrigger_1.default>
                          </a>)}
                        {!hasTicketUpdate && (<Avatar_1.default image={this.ticket.assignee && this.ticket.assignee.image} showOnlineBubble={this.ticket.assignee !== undefined} userId={this.ticket.assignee && this.ticket.assignee._id}/>)}
                        <div className='ticket-assignee-details'>
                          {!this.ticket.assignee && <h3>No User Assigned</h3>}
                          {this.ticket.assignee && (<react_1.Fragment>
                              <h3>{this.ticket.assignee.fullname}</h3>
                              <a className='comment-email-link uk-text-truncate uk-display-inline-block' href={`mailto:${this.ticket.assignee.email}`}>
                                {this.ticket.assignee.email}
                              </a>
                              <span className={'uk-display-block'}>{this.ticket.assignee.title}</span>
                            </react_1.Fragment>)}
                        </div>
                      </div>

                      {hasTicketUpdate && (<AssigneeDropdownPartial_1.default forwardedRef={this.assigneeDropdownPartial} ticketId={this.ticket._id} onClearClick={() => (this.ticket.assignee = undefined)} onAssigneeClick={({ agent }) => (this.ticket.assignee = agent)}/>)}
                    </div>

                    <div className='uk-width-1-1 padding-left-right-15'>
                      <div className='tru-card ticket-details uk-clearfix'>
                        {/* Type */}
                        <div className='uk-width-1-2 uk-float-left nopadding'>
                          <div className='marginright5'>
                            <span>Type</span>
                            {hasTicketUpdate && (<select value={this.ticket.type._id} onChange={e => {
                        const type = this.props.ticketTypes.find(t => t.get('_id') === e.target.value);
                        const priority = type
                            .get('priorities')
                            .findIndex(p => p.get('_id') === this.ticket.priority._id);
                        const hasPriority = priority !== -1;
                        if (!hasPriority) {
                            this.props.socket.emit(socketEventConsts_1.TICKETS_PRIORITY_SET, {
                                _id: this.ticket._id,
                                value: type.get('priorities').find(() => true)
                            });
                            showPriorityConfirm();
                        }
                        this.props.socket.emit(socketEventConsts_1.TICKETS_TYPE_SET, {
                            _id: this.ticket._id,
                            value: e.target.value
                        });
                    }}>
                                {mappedTypes &&
                        mappedTypes.map(type => (<option key={type.value} value={type.value}>
                                      {type.text}
                                    </option>))}
                              </select>)}
                            {!hasTicketUpdate && <div className='input-box'>{this.ticket.type.name}</div>}
                          </div>
                        </div>
                        {/* Priority */}
                        <div className='uk-width-1-2 uk-float-left nopadding'>
                          <div className='marginleft5'>
                            <span>Priority</span>
                            {hasTicketUpdate && (<select name='tPriority' id='tPriority' value={this.ticket.priority._id} onChange={e => this.props.socket.emit(socketEventConsts_1.TICKETS_PRIORITY_SET, {
                        _id: this.ticket._id,
                        value: e.target.value
                    })}>
                                {this.ticket.type &&
                        this.ticket.type.priorities &&
                        this.ticket.type.priorities.map(priority => (<option key={priority._id} value={priority._id}>
                                      {priority.name}
                                    </option>))}
                              </select>)}
                            {!hasTicketUpdate && <div className={'input-box'}>{this.ticket.priority.name}</div>}
                          </div>
                        </div>
                        {/*  Group */}
                        <div className='uk-width-1-1 nopadding uk-clearfix'>
                          <span>Group</span>
                          {hasTicketUpdate && (<select value={this.ticket.group._id} onChange={e => {
                        this.props.socket.emit(socketEventConsts_1.TICKETS_GROUP_SET, {
                            _id: this.ticket._id,
                            value: e.target.value
                        });
                    }}>
                              {mappedGroups &&
                        mappedGroups.map(group => (<option key={group.value} value={group.value}>
                                    {group.text}
                                  </option>))}
                            </select>)}
                          {!hasTicketUpdate && <div className={'input-box'}>{this.ticket.group.name}</div>}
                        </div>
                        {/*  Due Date */}
                        <div className='uk-width-1-1 p-0'>
                          <span>Due Date</span> {hasTicketUpdate && <span>-&nbsp;</span>}
                          {hasTicketUpdate && (<div className={'uk-display-inline'}>
                              <a role={'button'} onClick={e => {
                        e.preventDefault();
                        this.props.socket.emit(socketEventConsts_1.TICKETS_DUEDATE_SET, {
                            _id: this.ticket._id,
                            value: undefined
                        });
                    }}>
                                Clear
                              </a>
                              <DatePicker_1.default name={'ticket_due_date'} format={helpers_1.default.getShortDateFormat()} value={this.ticket.dueDate} small={true} onChange={e => {
                        const dueDate = (0, moment_1.default)(e.target.value, helpers_1.default.getShortDateFormat())
                            .utc()
                            .toISOString();
                        this.props.socket.emit(socketEventConsts_1.TICKETS_DUEDATE_SET, { _id: this.ticket._id, value: dueDate });
                    }}/>
                            </div>)}
                          {!hasTicketUpdate && (<div className='input-box'>
                              {helpers_1.default.formatDate(this.ticket.dueDate, this.props.common.get('shortDateFormat'))}
                            </div>)}
                        </div>

                        {/* Tags */}
                        <div className='uk-width-1-1 nopadding'>
                          <span>
                            Tags
                            {hasTicketUpdate && (<react_1.Fragment>
                                <span> - </span>
                                <div id='editTags' className={'uk-display-inline'}>
                                  <a role={'button'} style={{ fontSize: 11 }} className='no-ajaxy' onClick={() => {
                        this.props.showModal('ADD_TAGS_MODAL', {
                            ticketId: this.ticket._id,
                            currentTags: this.ticket.tags.map(tag => tag._id)
                        });
                    }}>
                                    Edit Tags
                                  </a>
                                </div>
                              </react_1.Fragment>)}
                          </span>
                          <div className='tag-list uk-clearfix'>
                            {this.ticket.tags &&
                    this.ticket.tags.map(tag => (<div key={tag._id} className='item'>
                                  {tag.name}
                                </div>))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {helpers_1.default.canUser('agent:*', true) && (<div className='uk-width-1-1 padding-left-right-15'>
                        <div className='tru-card ticket-details pr-0 pb-0' style={{ height: 250 }}>
                          Ticket History
                          <hr style={{ padding: 0, margin: 0 }}/>
                          <div className='history-items scrollable' style={{ paddingTop: 12 }}>
                            {this.ticket.history &&
                        this.ticket.history.map(item => (<div key={item._id} className='history-item'>
                                  <time dateTime={helpers_1.default.formatDate(item.date, this.props.common.get('longDateFormat'))}/>
                                  <em>
                                    Action by: <span>{item.owner.fullname}</span>
                                  </em>
                                  <p>{item.description}</p>
                                </div>))}
                          </div>
                        </div>
                      </div>)}
                  </div>
                </div>
              </div>
              {/* Right Side */}
              <div className='page-message nopadding' style={{ marginLeft: 360 }}>
                <div className='page-title-right noshadow'>
                  {this.props.common.get('hasThirdParty') && (<div className='page-top-comments uk-float-right'>
                      <a role='button' className='btn md-btn-primary no-ajaxy' onClick={e => {
                        e.preventDefault();
                        this.transferToThirdParty(e);
                    }}>
                        Transfer to ThirdParty
                      </a>
                    </div>)}
                  <div className='page-top-comments uk-float-right'>
                    <a role='button' className='btn no-ajaxy' onClick={e => {
                    e.preventDefault();
                    helpers_1.default.scrollToBottom('.page-content-right', true);
                }}>
                      Add Comment
                    </a>
                  </div>
                  <div className='onoffswitch subscribeSwitch uk-float-right' style={{ marginRight: 10, position: 'relative', top: 18 }}>
                    <input id={'subscribeSwitch'} type='checkbox' name='subscribeSwitch' className='onoffswitch-checkbox' checked={this.isSubscribed} onChange={e => this.onSubscriberChanged(e)}/>
                    <label className='onoffswitch-label' htmlFor='subscribeSwitch'>
                      <span className='onoffswitch-inner subscribeSwitch-inner'/>
                      <span className='onoffswitch-switch subscribeSwitch-switch'/>
                    </label>
                  </div>
                  <div className='pagination uk-float-right' style={{ marginRight: 5 }}>
                    <ul className='button-group'>
                      {helpers_1.default.canUser('tickets:print') && (<li className='pagination'>
                          <a href={`/tickets/print/${this.ticket.uid}`} className='btn no-ajaxy' style={{ borderRadius: 3, marginRight: 5 }} rel='noopener noreferrer' target='_blank'>
                            <i className='material-icons'>&#xE8AD;</i>
                          </a>
                        </li>)}
                    </ul>
                  </div>
                </div>
                <div className='page-content-right full-height scrollable'>
                  <div className='comments-wrapper'>
                    <IssuePartial_1.default ticketId={this.ticket._id} status={this.ticket.status} owner={this.ticket.owner} subject={this.ticket.subject} issue={this.ticket.issue} date={this.ticket.date} dateFormat={`${this.props.common.get('longDateFormat')}, ${this.props.common.get('timeFormat')}`} attachments={this.ticket.attachments} editorWindow={this.editorWindow} socket={this.props.socket}/>

                    {/* Tabs */}
                    {this.hasCommentsOrNotes && (<TruTabWrapper_1.default>
                        <TruTabSelectors_1.default style={{ marginLeft: 110 }}>
                          <TruTabSelector_1.default selectorId={0} label='All' active={true} showBadge={true} badgeText={this.commentsAndNotes.length}/>
                          <TruTabSelector_1.default selectorId={1} label='Comments' showBadge={true} badgeText={this.ticket ? this.ticket.comments && this.ticket.comments.length : 0}/>
                          {helpers_1.default.canUser('tickets:notes', true) && (<TruTabSelector_1.default selectorId={2} label='Notes' showBadge={true} badgeText={this.ticket ? this.ticket.notes && this.ticket.notes.length : 0}/>)}
                        </TruTabSelectors_1.default>

                        {/* Tab Sections */}
                        <TruTabSection_1.default sectionId={0} active={true}>
                          <div className='all-comments'>
                            {this.commentsAndNotes.map(item => (<CommentNotePartial_1.default key={item._id} ticketStatus={this.ticket.status} ticketSubject={this.ticket.subject} comment={item} isNote={item.isNote} dateFormat={`${this.props.common.get('longDateFormat')}, ${this.props.common.get('timeFormat')}`} onEditClick={() => {
                            this.editorWindow.openEditorWindow({
                                showSubject: false,
                                text: !item.isNote ? item.comment : item.note,
                                onPrimaryClick: data => {
                                    this.props.socket.emit(socketEventConsts_1.TICKETS_COMMENT_NOTE_SET, {
                                        _id: this.ticket._id,
                                        item: item._id,
                                        isNote: item.isNote,
                                        value: data.text
                                    });
                                }
                            });
                        }} onRemoveClick={() => {
                            this.props.socket.emit(socketEventConsts_1.TICKETS_COMMENT_NOTE_REMOVE, {
                                _id: this.ticket._id,
                                value: item._id,
                                isNote: item.isNote
                            });
                        }}/>))}
                          </div>
                        </TruTabSection_1.default>
                        <TruTabSection_1.default sectionId={1}>
                          <div className='comments'>
                            {this.ticket &&
                        this.ticket.comments.map(comment => (<CommentNotePartial_1.default key={comment._id} ticketStatus={this.ticket.status} ticketSubject={this.ticket.subject} comment={comment} dateFormat={`${this.props.common.get('longDateFormat')}, ${this.props.common.get('timeFormat')}`} onEditClick={() => {
                                this.editorWindow.openEditorWindow({
                                    showSubject: false,
                                    text: comment.comment,
                                    onPrimaryClick: data => {
                                        this.props.socket.emit(socketEventConsts_1.TICKETS_COMMENT_NOTE_SET, {
                                            _id: this.ticket._id,
                                            item: comment._id,
                                            isNote: comment.isNote,
                                            value: data.text
                                        });
                                    }
                                });
                            }} onRemoveClick={() => {
                                this.props.socket.emit(socketEventConsts_1.TICKETS_COMMENT_NOTE_REMOVE, {
                                    _id: this.ticket._id,
                                    value: comment._id,
                                    isNote: comment.isNote
                                });
                            }}/>))}
                          </div>
                        </TruTabSection_1.default>
                        <TruTabSection_1.default sectionId={2}>
                          <div className='notes'>
                            {this.ticket &&
                        this.ticket.notes.map(note => (<CommentNotePartial_1.default key={note._id} ticketStatus={this.ticket.status} ticketSubject={this.ticket.subject} comment={note} isNote={true} dateFormat={`${this.props.common.get('longDateFormat')}, ${this.props.common.get('timeFormat')}`} onEditClick={() => {
                                this.editorWindow.openEditorWindow({
                                    showSubject: false,
                                    text: note.note,
                                    onPrimaryClick: data => {
                                        this.props.socket.emit(socketEventConsts_1.TICKETS_COMMENT_NOTE_SET, {
                                            _id: this.ticket._id,
                                            item: note._id,
                                            isNote: note.isNote,
                                            value: data.text
                                        });
                                    }
                                });
                            }} onRemoveClick={() => {
                                this.props.socket.emit(socketEventConsts_1.TICKETS_COMMENT_NOTE_REMOVE, {
                                    _id: this.ticket._id,
                                    value: note._id,
                                    isNote: note.isNote
                                });
                            }}/>))}
                          </div>
                        </TruTabSection_1.default>
                      </TruTabWrapper_1.default>)}

                    {/* Comment / Notes Form */}
                    {this.ticket.status !== 3 &&
                    (helpers_1.default.canUser('comments:create', true) || helpers_1.default.canUser('tickets:notes', true)) && (<div className='uk-width-1-1 ticket-reply uk-clearfix'>
                          <Avatar_1.default image={this.props.shared.sessionUser.image} showOnlineBubble={false}/>
                          <TruTabWrapper_1.default style={{ paddingLeft: 85 }}>
                            <TruTabSelectors_1.default showTrack={false}>
                              {helpers_1.default.canUser('comments:create', true) && (<TruTabSelector_1.default selectorId={0} label={'Comment'} active={true}/>)}
                              {helpers_1.default.canUser('tickets:notes', true) && (<TruTabSelector_1.default selectorId={1} label={'Internal Note'} active={!helpers_1.default.canUser('comments:create', true)}/>)}
                            </TruTabSelectors_1.default>
                            <TruTabSection_1.default sectionId={0} style={{ paddingTop: 0 }} active={helpers_1.default.canUser('comments:create', true)}>
                              <form onSubmit={e => this.onCommentNoteSubmit(e, 'comment')}>
                                <EasyMDE_1.default allowImageUpload={true} inlineImageUploadUrl={`/api/v2/tickets/${this.ticket.uid}/upload/inline`} inlineImageUploadHeaders={{
                        ticketid: this.ticket._id,
                        Authorization: `Bearer ${(0, SessionContext_1.getSession)()?.token}`
                    }} ref={r => (this.commentMDE = r)}/>
                                <div className='uk-width-1-1 uk-clearfix' style={{ marginTop: 50 }}>
                                  <div className='uk-float-right'>
                                    <button type='submit' className='uk-button uk-button-accent' style={{ padding: '10px 15px' }}>
                                      Post Comment
                                    </button>
                                  </div>
                                </div>
                              </form>
                            </TruTabSection_1.default>
                            <TruTabSection_1.default sectionId={1} style={{ paddingTop: 0 }} active={!helpers_1.default.canUser('comments:create') && helpers_1.default.canUser('tickets:notes', true)}>
                              <form onSubmit={e => this.onCommentNoteSubmit(e, 'note')}>
                                <EasyMDE_1.default allowImageUpload={true} inlineImageUploadUrl={'/tickets/uploadmdeimage'} inlineImageUploadHeaders={{ ticketid: this.ticket._id }} ref={r => (this.noteMDE = r)}/>
                                <div className='uk-width-1-1 uk-clearfix' style={{ marginTop: 50 }}>
                                  <div className='uk-float-right'>
                                    <button type='submit' className='uk-button uk-button-accent' style={{ padding: '10px 15px' }}>
                                      Save Note
                                    </button>
                                  </div>
                                </div>
                              </form>
                            </TruTabSection_1.default>
                          </TruTabWrapper_1.default>
                        </div>)}
                  </div>
                </div>
              </div>
            </div>
            <OffCanvasEditor_1.default primaryLabel={'Save Edit'} ref={r => (this.editorWindow = r)}/>
          </react_1.Fragment>)}
      </div>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], SingleTicketContainer.prototype, "ticket", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], SingleTicketContainer.prototype, "isSubscribed", void 0);
__decorate([
    mobx_1.computed,
    __metadata("design:type", Object),
    __metadata("design:paramtypes", [])
], SingleTicketContainer.prototype, "notesTagged", null);
__decorate([
    mobx_1.computed,
    __metadata("design:type", Object),
    __metadata("design:paramtypes", [])
], SingleTicketContainer.prototype, "commentsAndNotes", null);
__decorate([
    mobx_1.computed,
    __metadata("design:type", Object),
    __metadata("design:paramtypes", [])
], SingleTicketContainer.prototype, "hasCommentsOrNotes", null);
SingleTicketContainer = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], SingleTicketContainer);
SingleTicketContainer.propTypes = {
    ticketId: prop_types_1.default.string,
    ticketUid: prop_types_1.default.string.isRequired,
    shared: prop_types_1.default.object.isRequired,
    sessionUser: prop_types_1.default.object,
    socket: prop_types_1.default.object.isRequired,
    common: prop_types_1.default.object.isRequired,
    ticketTypes: prop_types_1.default.object.isRequired,
    fetchTicketTypes: prop_types_1.default.func.isRequired,
    groupsState: prop_types_1.default.object.isRequired,
    fetchGroups: prop_types_1.default.func.isRequired,
    unloadGroups: prop_types_1.default.func.isRequired,
    showModal: prop_types_1.default.func.isRequired,
    transferToThirdParty: prop_types_1.default.func
};
const mapStateToProps = state => ({
    common: state.common.viewdata,
    shared: state.shared,
    sessionUser: state.shared.sessionUser,
    socket: state.shared.socket,
    ticketTypes: state.ticketsState.types,
    groupsState: state.groupsState
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, {
    fetchTicketTypes: tickets_1.fetchTicketTypes,
    fetchGroups: groups_1.fetchGroups,
    unloadGroups: groups_1.unloadGroups,
    showModal: common_1.showModal,
    transferToThirdParty: tickets_1.transferToThirdParty
})(SingleTicketContainer);
