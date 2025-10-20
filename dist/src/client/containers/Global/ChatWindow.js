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
const socketEventConsts_1 = require("serverSocket/socketEventConsts");
const messages_1 = require("actions/messages");
const common_1 = require("actions/common");
const axios_1 = __importDefault(require("axios"));
const animejs_1 = __importDefault(require("animejs"));
const jquery_1 = __importDefault(require("jquery"));
require("autogrow");
const helpers_1 = __importDefault(require("lib/helpers"));
let ChatWindow = class ChatWindow extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.containerRef = (0, react_1.createRef)();
        this.messageBoxRef = (0, react_1.createRef)();
        this.messagesRef = (0, react_1.createRef)();
        this.conversation = null;
        this.messagesPage = 0;
        (0, mobx_1.makeObservable)(this);
        this.onChatTextBoxGrow = this.onChatTextBoxGrow.bind(this);
        this.onUserTyping = this.onUserTyping.bind(this);
        this.onSaveChatWindowComplete = this.onSaveChatWindowComplete.bind(this);
    }
    componentDidMount() {
        this.getConversation();
        this.props.socket.on(socketEventConsts_1.MESSAGES_UI_USER_TYPING, this.onUserTyping);
        this.props.socket.on(socketEventConsts_1.MESSAGES_SAVE_CHAT_WINDOW_COMPLETE, this.onSaveChatWindowComplete);
    }
    componentDidUpdate(prevProps, prevState, snapshot) {
        helpers_1.default.setupScrollers();
        if (this.messagesRef.current) {
            helpers_1.default.scrollToBottom(this.messagesRef.current);
        }
        if (this.messageBoxRef.current) {
            const pThis = this;
            (0, jquery_1.default)(this.messageBoxRef.current).autogrow({
                postGrowCallback: this.onChatTextBoxGrow,
                enterPressed: (self, v) => {
                    pThis.onSendMessage(v);
                }
            });
        }
    }
    componentWillUnmount() {
        this.props.socket.off(socketEventConsts_1.MESSAGES_UI_USER_TYPING, this.onUserTyping);
        this.props.socket.off(socketEventConsts_1.MESSAGES_SAVE_CHAT_WINDOW_COMPLETE, this.onSaveChatWindowComplete);
    }
    onUserTyping(data) {
        // console.log(data)
    }
    onChatTextBoxGrow(self, oldHeight, newHeight) {
        if (oldHeight === newHeight || !this.messagesRef.current)
            return;
        const $messages = (0, jquery_1.default)(this.messagesRef.current);
        $messages.css({ 'min-height': '170px', 'max-height': '220px' });
        self.parent().css({ 'max-height': '77px', 'min-height': '16px' });
        if (newHeight < 80)
            $messages.height($messages.height() - (newHeight - oldHeight));
        $messages.scrollTop($messages[0].scrollHeight);
    }
    getConversation() {
        if (!this.props.conversationId)
            return;
        axios_1.default
            .get(`/api/v2/messages/conversations/${this.props.conversationId}`)
            .then(res => {
            console.log(res.data);
            if (res.data.success && res.data.conversation)
                this.conversation = res.data.conversation;
        })
            .catch(e => {
            console.log(e);
        });
    }
    onSendMessage(text) {
        console.log(text);
    }
    onTitleClicked(e) {
        e.preventDefault();
        if (this.containerRef.current) {
            const topValue = this.containerRef.current.offsetTop;
            (0, animejs_1.default)({
                targets: this.containerRef.current,
                top: topValue === -280 ? '-29px' : '-280px',
                duration: 250,
                easing: 'easeInOutCirc'
            });
        }
    }
    onCloseClicked(e) {
        e.preventDefault();
        if (this.containerRef.current) {
            (0, jquery_1.default)(this.containerRef.current).hide();
        }
        // Save chat window
        this.props.socket.emit(socketEventConsts_1.MESSAGES_SAVE_CHAT_WINDOW, {
            userId: this.props.sessionUser._id,
            convoId: this.props.conversationId,
            remove: true
        });
    }
    onSaveChatWindowComplete() {
        this.props.setSessionUser();
    }
    render() {
        if (!this.props.sessionUser || !this.conversation)
            return null;
        return (<div ref={this.containerRef} className='chat-box-position'>
        <div className='chat-box'>
          <div className='chat-box-title'>
            <div className='chat-box-title-buttons right'>
              <a href='#' className='chatCloseBtn no-ajaxy'>
                <i className='material-icons material-icons-small' onClick={e => this.onCloseClicked(e)}>
                  close
                </i>
              </a>
            </div>
            <h4 className='chat-box-title-text-wrapper' onClick={e => this.onTitleClicked(e)}>
              <a href='#' className={'no-ajaxy'}>
                {this.conversation.partner.fullname}
              </a>
            </h4>
          </div>
          <div ref={this.messagesRef} className='chat-box-messages scrollable'>
            {this.conversation.messages.map(message => {
                if (message.owner._id.toString() === this.props.sessionUser._id.toString()) {
                    return (<div key={message._id} className={'chat-message chat-message-user uk-clearfix'}>
                    <div className='chat-text-wrapper'>
                      <div className='chat-text chat-text-user'>
                        <div className='chat-text-inner'>
                          <span>{message.body.replace(/\n\r?/g, '<br />')}</span>
                        </div>
                      </div>
                    </div>
                  </div>);
                }
                else {
                    // From Partner
                    const imageUrl = message.owner.image || 'defaultProfile.jpg';
                    return (<div key={message._id} className={'chat-message uk-clearfix'}>
                    <div className='chat-user-profile'>
                      <img src={`/uploads/users/${imageUrl}`} alt={message.owner.fullname}/>
                    </div>
                    <div className='chat-text-wrapper'>
                      <div className='chat-text'>
                        <div className='chat-text-inner'>
                          <span>{message.body.replace(/\n\r?/g, '<br />')}</span>
                        </div>
                      </div>
                    </div>
                  </div>);
                }
            })}
          </div>
          <div className='chat-box-text'>
            <textarea ref={this.messageBoxRef} rows='1' className='textAreaAutogrow autogrow-short'></textarea>
          </div>
        </div>
      </div>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ChatWindow.prototype, "conversation", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ChatWindow.prototype, "messagesPage", void 0);
ChatWindow = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], ChatWindow);
ChatWindow.propTypes = {
    sessionUser: prop_types_1.default.object,
    setSessionUser: prop_types_1.default.func.isRequired,
    socket: prop_types_1.default.object.isRequired,
    sendMessage: prop_types_1.default.func.isRequired,
    conversationId: prop_types_1.default.string.isRequired
};
const mapStateToProps = state => ({
    sessionUser: state.shared.sessionUser,
    socket: state.shared.socket
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { sendMessage: messages_1.sendMessage, setSessionUser: common_1.setSessionUser })(ChatWindow);
