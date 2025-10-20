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
 *  Updated:    2/12/19 11:49 PM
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
var OnlineUserListPartial_1;
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const moment_timezone_1 = __importDefault(require("moment-timezone"));
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
const lodash_1 = require("lodash");
const socketEventConsts_1 = require("serverSocket/socketEventConsts");
const chat_1 = require("lib/chat");
const OffCanvas_1 = __importDefault(require("components/OffCanvas"));
const uikit_1 = __importDefault(require("uikit"));
let OnlineUserListPartial = OnlineUserListPartial_1 = class OnlineUserListPartial extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.activeUsers = new Map();
        (0, mobx_1.configure)({ enforceActions: 'never' });
        (0, mobx_1.makeObservable)(this);
        this.onSocketUpdateUsers = this.onSocketUpdateUsers.bind(this);
    }
    componentDidMount() {
        this.props.socket.on('updateUsers', this.onSocketUpdateUsers);
    }
    componentWillUnmount() {
        this.props.socket.off('updateUsers', this.onSocketUpdateUsers);
    }
    onSocketUpdateUsers(data) {
        this.activeUsers.replace(data);
    }
    isActiveUser(username) {
        return !!this.activeUsers.get(username);
    }
    onUserClicked(e, _id) {
        e.preventDefault();
        uikit_1.default.offcanvas.hide();
        (0, chat_1.startConversation)(this.props.sessionUser._id, _id).then(conversation => {
            this.props.socket.emit(socketEventConsts_1.MESSAGES_SPAWN_CHAT_WINDOW, { convoId: conversation._id });
        });
    }
    fromNow(timezone, date) {
        if ((0, lodash_1.isUndefined)(date)) {
            return 'Never';
        }
        moment_timezone_1.default.updateLocale('en', {
            relativeTime: {
                future: 'in %s',
                past: '%s ago',
                s: 'a few seconds',
                m: '1m',
                mm: '%dm',
                h: '1h',
                hh: '%dh',
                d: '1d',
                dd: '%dd',
                M: '1mo',
                MM: '%dmos',
                y: '1y',
                yy: '%dyrs'
            }
        });
        return moment_timezone_1.default
            .utc(date)
            .tz(timezone)
            .fromNow();
    }
    render() {
        const { timezone, users } = this.props;
        return (<OffCanvas_1.default title={'Online Users'} id={'online-user-list'}>
        <div style={{ padding: '0 5px' }}>
          <div className='active-now'>
            <h5>Active Now</h5>
            <div className='online-list-wrapper'>
              <ul className='online-list'>
                {(0, mobx_1.entries)(this.activeUsers).map(([key, value]) => {
                if (this.props.sessionUser && value.user._id === this.props.sessionUser._id)
                    return null;
                const image = value.user.image || 'defaultProfile.jpg';
                const isAgentOrAdmin = value.user.role.isAdmin || value.user.role.isAgent;
                return (<li key={key}>
                      <a className={'no-ajaxy'} onClick={e => this.onUserClicked(e, value.user._id)}>
                        <div className='user-list-user'>
                          <div className='image'>
                            <img src={`/uploads/users/${image}`} alt='Profile Pic'/>
                          </div>
                          <span className='online-status' data-user-status-id={value.user._id}/>
                          <div className={'user-name' + (isAgentOrAdmin ? ' _agent' : '')}>
                            {value.user.fullname + (isAgentOrAdmin ? ' - Agent' : '')}
                          </div>
                        </div>
                      </a>
                    </li>);
            })}
              </ul>
            </div>
          </div>

          <h5>More Conversations</h5>
          <div className='user-list-wrapper' style={{ lineHeight: 'normal' }}>
            <div className='online-list-search-box search-box' style={{ borderTop: '1px solid rgba(0,0,0,0.1)', borderRight: 'none' }}>
              <input type='text' placeholder={'Search'}/>
            </div>
            <ul className='user-list'>
              {users.map(user => {
                if (this.props.sessionUser && user._id === this.props.sessionUser._id)
                    return null;
                const image = user.get('image') || 'defaultProfile.jpg';
                return (<li key={user.get('_id')} data-search-term={user.get('fullname').toLowerCase()}>
                    <a className='no-ajaxy' onClick={e => OnlineUserListPartial_1.onUserClicked(e, user.get('_id'))}>
                      <div className='user-list-user'>
                        <div className='image'>
                          <img src={`/uploads/users/${image}`} alt='Profile Picture'/>
                        </div>
                      </div>
                      <span className={'online-status-offline' + (this.isActiveUser(user.get('username')) ? ' success-text' : '')} data-user-status-id={user.get('_id')}>
                        {this.isActiveUser(user.get('username'))
                        ? 'Now'
                        : this.fromNow(timezone, user.get('lastOnline'))}
                      </span>
                      <div className='user-name'>{user.get('fullname')}</div>
                    </a>
                  </li>);
            })}
            </ul>
          </div>
        </div>
      </OffCanvas_1.default>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], OnlineUserListPartial.prototype, "activeUsers", void 0);
OnlineUserListPartial = OnlineUserListPartial_1 = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], OnlineUserListPartial);
OnlineUserListPartial.propTypes = {
    sessionUser: prop_types_1.default.object.isRequired,
    timezone: prop_types_1.default.string.isRequired,
    users: prop_types_1.default.array.isRequired,
    socket: prop_types_1.default.object.isRequired
};
exports.default = OnlineUserListPartial;
