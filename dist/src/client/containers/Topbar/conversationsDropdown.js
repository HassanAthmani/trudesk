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
 *  Updated:    2/12/19 1:23 AM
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
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
const moment_timezone_1 = __importDefault(require("moment-timezone"));
const socketEventConsts_1 = require("serverSocket/socketEventConsts");
const PDropdown_1 = __importDefault(require("components/PDropdown"));
const helpers_1 = __importDefault(require("lib/helpers"));
const lib_history_1 = __importDefault(require("lib/lib-history"));
let ConversationsDropdownPartial = class ConversationsDropdownPartial extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.conversations = [];
        (0, mobx_1.makeObservable)(this);
        this.onUpdateConversationsNotifications = this.onUpdateConversationsNotifications.bind(this);
    }
    componentDidMount() {
        this.props.socket.on(socketEventConsts_1.MESSAGES_UPDATE_UI_CONVERSATION_NOTIFICATIONS, this.onUpdateConversationsNotifications);
    }
    componentWillUnmount() {
        this.props.socket.off(socketEventConsts_1.MESSAGES_UPDATE_UI_CONVERSATION_NOTIFICATIONS, this.onUpdateConversationsNotifications);
    }
    onUpdateConversationsNotifications(data) {
        helpers_1.default.setupScrollers();
        if (!helpers_1.default.arrayIsEqual(this.conversations, data.conversations))
            this.conversations = data.conversations;
    }
    onConversationClicked(e, id) {
        e.preventDefault();
        lib_history_1.default.push(`/messages/${id}`);
    }
    render() {
        const { timezone, shortDateFormat, forwardedRef } = this.props;
        return (<PDropdown_1.default ref={forwardedRef} id={'conversations'} title={'Conversations'} titleHref={'/messages'} topOffset={-4} leftOffset={4} onShow={() => {
                this.props.socket.emit(socketEventConsts_1.MESSAGES_UPDATE_UI_CONVERSATION_NOTIFICATIONS);
            }} rightComponent={<a href={'/messages/startconversation'} className={'hoverUnderline'}>
            Start Conversation
          </a>} footerComponent={<div className={'uk-text-center' + (this.conversations.length < 1 ? ' hide' : '')}>
            <a className={'no-ajaxy hoverUnderline'} onClick={() => {
                    lib_history_1.default.push('/messages');
                }}>
              View All Conversations
            </a>
          </div>}>
        <div className={'items scrollable close-on-click'}>
          <ul>
            {this.conversations.map(conversation => {
                const profilePic = conversation.partner.image || 'defaultProfile.jpg';
                const formattedTimestamp = moment_timezone_1.default
                    .utc(conversation.updatedAt)
                    .tz(timezone)
                    .format('YYYY-MM-DDThh:mm');
                const formattedDate = moment_timezone_1.default
                    .utc(conversation.updatedAt)
                    .tz(timezone)
                    .format(shortDateFormat);
                return (<li key={conversation._id}>
                  <a className='no-ajaxy messageNotification uk-position-relative' onClick={e => this.onConversationClicked(e, conversation._id)}>
                    <div className='uk-clearfix'>
                      <div className='profilePic uk-float-left'>
                        <img src={`/uploads/users/${profilePic}`} alt='Profile Picture'/>
                      </div>
                      <div className='messageAuthor'>
                        <strong>{conversation.partner.fullname}</strong>
                      </div>
                      <div className='messageSnippet'>
                        <span>{conversation.recentMessage}</span>
                      </div>
                      <div className='messageDate' style={{ position: 'absolute', top: '10px', right: '15px' }}>
                        <time dateTime={formattedTimestamp}>{formattedDate}</time>
                      </div>
                    </div>
                  </a>
                </li>);
            })}
          </ul>
        </div>
      </PDropdown_1.default>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ConversationsDropdownPartial.prototype, "conversations", void 0);
ConversationsDropdownPartial = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], ConversationsDropdownPartial);
ConversationsDropdownPartial.propTypes = {
    timezone: prop_types_1.default.string.isRequired,
    shortDateFormat: prop_types_1.default.string.isRequired,
    socket: prop_types_1.default.object.isRequired,
    forwardedRef: prop_types_1.default.any.isRequired
};
exports.default = ConversationsDropdownPartial;
