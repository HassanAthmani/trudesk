"use strict";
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
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
const clsx_1 = __importDefault(require("clsx"));
const lib_history_1 = __importDefault(require("lib/lib-history"));
const accounts_1 = require("actions/accounts");
const messages_1 = require("actions/messages");
const socketEventConsts_1 = require("serverSocket/socketEventConsts");
const Avatar_1 = __importDefault(require("components/Avatar/Avatar"));
const SpinLoader_1 = __importDefault(require("components/SpinLoader"));
const PageTitle_1 = __importDefault(require("components/PageTitle"));
const Grid_1 = __importDefault(require("components/Grid"));
const GridItem_1 = __importDefault(require("components/Grid/GridItem"));
const index_1 = require("lib/chat/index");
const uikit_1 = __importDefault(require("uikit"));
const jquery_1 = __importDefault(require("jquery"));
const helpers_1 = __importDefault(require("lib/helpers"));
const react_helmet_async_1 = require("react-helmet-async");
const TitleContext_1 = __importDefault(require("app/TitleContext"));
let MessagesContainer = class MessagesContainer extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.userListShown = false;
        this.userListSearchText = '';
        this.mutableUserList = [];
        this.singleConversationLoaded = false;
        this.typingTimers = {};
        this.showNewConvoLoaded = false;
        this.conversationScrollSpy = (0, react_1.createRef)();
        this.userTypingBubbles = (0, react_1.createRef)();
        this.messagesContainer = (0, react_1.createRef)();
        (0, mobx_1.makeObservable)(this);
        this.setupContextMenu = this.setupContextMenu.bind(this);
        this.onReceiveMessage = this.onReceiveMessage.bind(this);
        this.onUserIsTyping = this.onUserIsTyping.bind(this);
        this.onUserStopTyping = this.onUserStopTyping.bind(this);
        this._stopTyping = this._stopTyping.bind(this);
    }
    componentDidMount() {
        this.props.fetchConversations();
        this.props.socket.on(socketEventConsts_1.MESSAGES_UI_USER_TYPING, this.onUserIsTyping);
        this.props.socket.on(socketEventConsts_1.MESSAGES_UI_RECEIVE, this.onReceiveMessage);
        helpers_1.default.resizeFullHeight();
        if (this.props.initialConversation) {
            this.props.fetchSingleConversation({ _id: this.props.initialConversation }).then(() => {
                this.scrollToMessagesBottom(true);
            });
        }
        // if (this.props.showNewConvo === 'true') {
        //   this.showUserList()
        // }
    }
    componentDidUpdate(prevProps, prevState, snapshot) {
        helpers_1.default.resizeAll();
        helpers_1.default.setupScrollers();
        this.setupContextMenu();
        // Hack in a way to show the user list on the /startconversation route
        if (!prevProps.sessionUser &&
            this.props.sessionUser &&
            this.props.showNewConvo === 'true' &&
            !this.showNewConvoLoaded) {
            this.showNewConvoLoaded = true;
            this.showUserList();
        }
    }
    componentWillUnmount() {
        this.props.unloadAccounts();
        this.props.unloadConversations();
        this.props.unloadSingleConversation();
        this.props.socket.off(socketEventConsts_1.MESSAGES_UI_USER_TYPING, this.onUserIsTyping);
        this.props.socket.off(socketEventConsts_1.MESSAGES_UI_RECEIVE, this.onReceiveMessage);
    }
    onReceiveMessage(data) {
        data.isOwner = data.message.owner._id.toString() === this.props.sessionUser._id.toString();
        this.props.receiveMessage(data);
        // Hide Bubbles
        const currentConversation = this.props.messagesState.currentConversation;
        if (!data.isOwner &&
            currentConversation &&
            currentConversation.get('_id').toString() === data.message.conversation.toString()) {
            if (this.userTypingBubbles.current && !this.userTypingBubbles.current.classList.contains('hide'))
                this.userTypingBubbles.current.classList.add('hide');
        }
    }
    onUserIsTyping(data) {
        const typingTimerKey = `${data.cid}_${data.from}`;
        if (this.typingTimers[typingTimerKey]) {
            clearTimeout(this.typingTimers[typingTimerKey]);
        }
        this.typingTimers[typingTimerKey] = setTimeout(this._stopTyping, 10000, data.cid, data.from);
        // Show Bubbles
        if (this.props.messagesState.currentConversation) {
            if (this.props.messagesState.currentConversation.get('_id').toString() === data.cid.toString()) {
                this.scrollToMessagesBottom(false);
                if (this.userTypingBubbles.current && this.userTypingBubbles.current.classList.contains('hide'))
                    this.userTypingBubbles.current.classList.remove('hide');
            }
        }
    }
    _stopTyping(cid, from) {
        const typingTimerKey = `${cid}_${from}`;
        this.typingTimers[typingTimerKey] = undefined;
        // Hide Bubbles
        if (this.props.messagesState.currentConversation) {
            if (this.props.messagesState.currentConversation.get('_id').toString() === cid.toString()) {
                if (this.userTypingBubbles.current && !this.userTypingBubbles.current.classList.contains('hide'))
                    this.userTypingBubbles.current.classList.add('hide');
            }
        }
    }
    onUserStopTyping(data) {
        // console.log(data)
    }
    showUserList(e) {
        if (e)
            e.preventDefault();
        if (this.props.sessionUser.role.isAdmin || this.props.sessionUser.role.isAgent)
            this.props.fetchAccounts({ type: 'all', limit: -1 }).then(() => {
                this.mutableUserList = this.props.accountsState.accounts;
                this.userListShown = true;
            });
        else
            this.props.fetchAccounts({ type: 'agents' }).then(() => {
                this.mutableUserList = this.props.accountsState.accounts;
                this.userListShown = true;
            });
    }
    hideUserList(e) {
        if (e)
            e.preventDefault();
        this.props.unloadAccounts();
        this.userListShown = false;
    }
    onUserListSearchChange(e) {
        this.userListSearchText = e.target.value;
        if (this.userListSearchText.length > 3) {
            this.mutableUserList = this.props.accountsState.accounts.filter(i => i
                .get('fullname')
                .toLowerCase()
                .includes(this.userListSearchText.toLowerCase()));
        }
        else
            this.mutableUserList = this.props.accountsState.accounts;
    }
    onUserStartConversationClick(account) {
        if (!account || !this.props.sessionUser) {
            helpers_1.default.UI.showSnackbar('Invalid participants', true);
            return false;
        }
        (0, index_1.startConversation)(this.props.sessionUser._id, account.get('_id'))
            .then(conversation => {
            this.userListShown = false;
            this.props.unloadAccounts();
            this.props.unloadConversations().then(() => {
                this.props.fetchConversations();
            });
            this.props.unloadSingleConversation().then(() => {
                this.singleConversationLoaded = false;
                this.props.fetchSingleConversation({ _id: conversation._id }).then(() => {
                    this.scrollToMessagesBottom(true);
                });
            });
        })
            .catch(err => {
            helpers_1.default.UI.showSnackbar(err.message, true);
        });
    }
    setupContextMenu() {
        const self = this;
        // Setup Context Menu
        helpers_1.default.setupContextMenu('#conversationList > ul > li', function (action, target) {
            let $li = (0, jquery_1.default)(target);
            if (!$li.is('li')) {
                $li = (0, jquery_1.default)(target).parents('li');
            }
            const convoId = $li.attr('data-conversation-id');
            if (action.toLowerCase() === 'delete') {
                uikit_1.default.modal.confirm('Are you sure you want to delete this conversation?', function () {
                    // Confirm
                    self.deleteConversation(convoId);
                }, 
                // Cancel Function
                function () { }, {
                    labels: { Ok: 'YES' },
                    confirmButtonClass: 'md-btn-danger'
                });
            }
        });
    }
    deleteConversation(convoId) {
        this.props.deleteConversation({ convoId });
    }
    scrollToMessagesBottom(hideLoader) {
        setTimeout(() => {
            if (this.messagesContainer.current)
                helpers_1.default.scrollToBottom((0, jquery_1.default)(this.messagesContainer.current), false);
            if (hideLoader)
                this.singleConversationLoaded = true;
        }, 100);
    }
    onConversationClicked(id) {
        if (this.props.messagesState.currentConversation &&
            this.props.messagesState.currentConversation.get('_id').toString() === id.toString())
            return;
        // History.replaceState(null, null, `/messages/${id}`)
        this.props.unloadSingleConversation().then(() => {
            this.singleConversationLoaded = false;
            this.props.fetchSingleConversation({ _id: id }).then(() => {
                lib_history_1.default.push(`/messages/${id}`);
                this.scrollToMessagesBottom(true);
            });
        });
    }
    onSendMessageKeyDown(e, cid, to) {
        if (e.code !== 'Enter' || e.code !== 'NumpadEnter') {
            this.props.socket.emit(socketEventConsts_1.MESSAGES_USER_TYPING, { cid, to, from: this.props.sessionUser._id });
        }
    }
    onSendMessageSubmit(e, cId, to) {
        e.preventDefault();
        if (!cId || !to)
            return;
        if (e.target.chatMessage && e.target.chatMessage.value !== '') {
            this.props
                .sendMessage({
                cId,
                owner: this.props.sessionUser._id,
                body: e.target.chatMessage.value.trim()
            })
                .then(res => {
                this.props.socket.emit(socketEventConsts_1.MESSAGES_SEND, {
                    to,
                    from: this.props.sessionUser._id,
                    message: res.message
                });
                (0, jquery_1.default)(e.target.chatMessage).val('');
                this.scrollToMessagesBottom();
            });
        }
    }
    render() {
        const { currentConversation } = this.props.messagesState;
        return (<div>
        <TitleContext_1.default.Consumer>
          {({ title }) => (<react_helmet_async_1.Helmet>
              <title>{title} Conversations</title>
            </react_helmet_async_1.Helmet>)}
        </TitleContext_1.default.Consumer>
        <Grid_1.default>
          <GridItem_1.default width={'3-10'} extraClass={'full-height'}>
            <PageTitle_1.default title={'Conversations'} extraClasses={'page-title-border-right'} hideBorderBottom={true} rightComponent={<div className={'uk-position-relative'}>
                  <div id='convo-actions' style={{ position: 'absolute', top: 20, right: 15 }}>
                    {!this.userListShown && (<a title='Start Conversation' className='no-ajaxy' style={{ display: 'block', height: 28 }} onClick={e => this.showUserList(e)}>
                        <i className='material-icons' style={{ fontSize: '28px', fontWeight: 300 }}>
                          add
                        </i>
                      </a>)}
                    {this.userListShown && (<a className='no-ajaxy' style={{ height: 28, lineHeight: '30px', fontSize: '16px', fontWeight: 300 }} onClick={e => this.hideUserList(e)}>
                        Cancel
                      </a>)}
                  </div>
                </div>}/>

            {!this.userListShown && (<div id={'conversationList'} className='page-content-left noborder full-height'>
                <ul className='message-items scrollable'>
                  {this.props.messagesState.conversations.map(convo => {
                    const partnerId = convo.get('partner').get('_id');
                    const partnerImage = convo.get('partner').get('image') || 'defaultProfile.jpg';
                    const updatedDate = helpers_1.default.getCalendarDate(convo.get('updatedAt'));
                    const isCurrentConversation = !!(this.props.messagesState.currentConversation &&
                        this.props.messagesState.currentConversation.toJS()._id.toString() === convo.toJS()._id.toString());
                    return (<li key={convo.get('_id')} className={(0, clsx_1.default)(isCurrentConversation && 'active')} data-conversation-id={convo.get('_id')} // Used for ContextMenu
                     onClick={() => this.onConversationClicked(convo.get('_id'))}>
                        <Avatar_1.default userId={partnerId} image={partnerImage}/>
                        <div className='convo-info'>
                          <span className='message-from'>{convo.get('partner').get('fullname')}</span>
                          <span className='message-date'>{updatedDate}</span>
                          <span className='message-subject'>{convo.get('recentMessage')}</span>
                        </div>
                      </li>);
                })}
                </ul>
              </div>)}
            {this.userListShown && (<div id='conversationUserList' className='page-content-left noborder full-height'>
                <div className='search-box'>
                  <input type='text' placeholder={'Search'} value={this.userListSearchText} onChange={e => this.onUserListSearchChange(e)}/>
                </div>
                <ul className='message-items scrollable'>
                  {this.mutableUserList.map(account => {
                    const accountImage = account.get('image') || 'defaultProfile.jpg';
                    if (account.get('_id').toString() === this.props.sessionUser._id.toString())
                        return null;
                    return (<li key={account.get('_id')} onClick={() => this.onUserStartConversationClick(account)}>
                        <Avatar_1.default userId={account.get('_id')} image={accountImage}/>
                        <div className='convo-info'>
                          <span className='message-from'>{account.get('fullname')}</span>
                          <span className='message-date'>{account.get('title')}</span>
                          <span className='message-subject'>
                            <a href={`mailto:${account.get('email')}`}>{account.get('email')}</a>
                          </span>
                        </div>
                      </li>);
                })}
                </ul>
              </div>)}
          </GridItem_1.default>
          {currentConversation && (<GridItem_1.default width={'7-10'} extraClass={'nopadding page-message uk-position-relative'}>
              <SpinLoader_1.default active={!this.singleConversationLoaded} animate={true} animateDelay={300}/>
              <div ref={this.messagesContainer} className='page-content page-content-right full-height scrollable' data-offset={41} style={{ marginBottom: '41px !important' }}>
                <span className={'conversation-start'}>
                  Conversation Started on{' '}
                  {helpers_1.default.formatDate(currentConversation.get('createdAt'), helpers_1.default.getLongDateWithTimeFormat())}
                </span>
                {currentConversation.get('requestingUserMeta').get('deletedAt') && (<span className={'conversation-deleted'}>
                    Conversation Deleted at{' '}
                    {helpers_1.default.formatDate(currentConversation.get('requestingUserMeta').get('deletedAt'), helpers_1.default.getLongDateWithTimeFormat())}
                  </span>)}
                <div ref={this.conversationScrollSpy} className={(0, clsx_1.default)('uk-text-center', 'uk-hidden')}>
                  <i className='uk-icon-refresh uk-icon-spin'/>
                </div>
                <div id={'messages'}>
                  {currentConversation.get('messages').map(message => {
                    const ownerImage = message.get('owner').get('image') || 'defaultProfile.jpg';
                    const isMessageOwner = message
                        .get('owner')
                        .get('_id')
                        .toString() === this.props.sessionUser._id;
                    const formattedDate = helpers_1.default.formatDate(message.get('createdAt'), helpers_1.default.getShortDateWithTimeFormat());
                    return (<div key={message.get('_id')}>
                        {!isMessageOwner && (<div className={'message message-left'}>
                            <img src={`/uploads/users/${ownerImage}`} alt='Profile Image' title={formattedDate} data-uk-tooltip="{pos: 'left', animation: false}"/>
                            <div className='message-body'>{message.get('body')}</div>
                          </div>)}
                        {isMessageOwner && (<div className={'message message-right'}>
                            <div className='message-body' data-uk-tooltip="{pos:'right', animation: false}" title={formattedDate}>
                              {message.get('body')}
                            </div>
                          </div>)}
                      </div>);
                })}

                  <div ref={this.userTypingBubbles} className='user-is-typing-wrapper padding-10 uk-clearfix hide'>
                    <div className='chat-user-profile smaller' style={{ position: 'relative', float: 'left', left: 0 }}>
                      <img className={'round profileImage'} src={`/uploads/users/${currentConversation.get('partner').get('image') ||
                    'defaultProfile.jpg'}`} alt=''/>
                    </div>
                    <div className='user-is-typing hide-arrow' style={{ marginLeft: 40, marginTop: 3, background: '#ddd', border: 'none' }}>
                      <div className='dot'/>
                      <div className='dot'/>
                      <div className='dot'/>
                    </div>
                  </div>
                </div>
              </div>
              <div className='message-textbox'>
                <form action='#' onSubmit={e => this.onSendMessageSubmit(e, currentConversation.get('_id'), currentConversation.get('partner').get('_id'))}>
                  <input type='text' name={'chatMessage'} placeholder={'Type your message...'} onKeyDown={e => this.onSendMessageKeyDown(e, currentConversation.get('_id'), currentConversation.get('partner').get('_id'))}/>
                  <button type={'submit'}>SEND</button>
                </form>
              </div>
            </GridItem_1.default>)}
        </Grid_1.default>
        <ul className='context-menu'>
          <li data-action={'delete'} style={{ color: '#d32f2f' }}>
            Delete Conversation
          </li>
        </ul>
      </div>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], MessagesContainer.prototype, "userListShown", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], MessagesContainer.prototype, "userListSearchText", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], MessagesContainer.prototype, "mutableUserList", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], MessagesContainer.prototype, "singleConversationLoaded", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], MessagesContainer.prototype, "typingTimers", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], MessagesContainer.prototype, "showNewConvoLoaded", void 0);
MessagesContainer = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], MessagesContainer);
MessagesContainer.propTypes = {
    sessionUser: prop_types_1.default.object,
    socket: prop_types_1.default.object.isRequired,
    fetchAccounts: prop_types_1.default.func.isRequired,
    unloadAccounts: prop_types_1.default.func.isRequired,
    accountsState: prop_types_1.default.object.isRequired,
    fetchConversations: prop_types_1.default.func.isRequired,
    unloadConversations: prop_types_1.default.func.isRequired,
    deleteConversation: prop_types_1.default.func.isRequired,
    fetchSingleConversation: prop_types_1.default.func.isRequired,
    setCurrentConversation: prop_types_1.default.func.isRequired,
    unloadSingleConversation: prop_types_1.default.func.isRequired,
    sendMessage: prop_types_1.default.func.isRequired,
    receiveMessage: prop_types_1.default.func.isRequired,
    messagesState: prop_types_1.default.object.isRequired,
    initialConversation: prop_types_1.default.string,
    showNewConvo: prop_types_1.default.string
};
const mapStateToProps = state => ({
    sessionUser: state.shared.sessionUser,
    socket: state.shared.socket,
    messagesState: state.messagesState,
    accountsState: state.accountsState
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, {
    fetchAccounts: accounts_1.fetchAccounts,
    unloadAccounts: accounts_1.unloadAccounts,
    fetchConversations: messages_1.fetchConversations,
    unloadConversations: messages_1.unloadConversations,
    deleteConversation: messages_1.deleteConversation,
    fetchSingleConversation: messages_1.fetchSingleConversation,
    setCurrentConversation: messages_1.setCurrentConversation,
    unloadSingleConversation: messages_1.unloadSingleConversation,
    sendMessage: messages_1.sendMessage,
    receiveMessage: messages_1.receiveMessage
})(MessagesContainer);
