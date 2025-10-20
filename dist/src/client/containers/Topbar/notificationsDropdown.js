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
 *  Updated:    2/11/19 11:06 PM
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
const moment_timezone_1 = __importDefault(require("moment-timezone"));
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
const PDropdown_1 = __importDefault(require("components/PDropdown"));
const helpers_1 = __importDefault(require("lib/helpers"));
const socketEventConsts_1 = require("serverSocket/socketEventConsts");
const lib_history_1 = __importDefault(require("lib/lib-history"));
let NotificationsDropdownPartial = class NotificationsDropdownPartial extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.notifications = [];
        (0, mobx_1.makeObservable)(this);
        this.onSocketUpdateNotifications = this.onSocketUpdateNotifications.bind(this);
        this.clearNotificationsClicked = this.clearNotificationsClicked.bind(this);
        this.markNotificationRead = this.markNotificationRead.bind(this);
    }
    componentDidMount() {
        this.props.socket.on(socketEventConsts_1.NOTIFICATIONS_UPDATE, this.onSocketUpdateNotifications);
    }
    componentWillUnmount() {
        this.props.socket.off(socketEventConsts_1.NOTIFICATIONS_UPDATE, this.onSocketUpdateNotifications);
    }
    onSocketUpdateNotifications(data) {
        if (!helpers_1.default.arrayIsEqual(this.notifications, data.items))
            this.notifications = data.items;
    }
    clearNotificationsClicked(e) {
        e.preventDefault();
        e.stopPropagation();
        this.props.socket.emit(socketEventConsts_1.NOTIFICATIONS_CLEAR);
    }
    markNotificationRead(e, notification) {
        e.preventDefault();
        e.stopPropagation();
        this.props.socket.emit(socketEventConsts_1.NOTIFICATIONS_MARK_READ, notification._id);
        lib_history_1.default.push(`/tickets/${notification.data.ticket.uid}`);
    }
    render() {
        const { shortDateFormat, timezone, forwardedRef } = this.props;
        return (<PDropdown_1.default ref={forwardedRef} id={'notifications'} title={'Notifications'} topOffset={-4} leftOffset={4} rightComponent={<a className={'hoverUnderline no-ajaxy'} onClick={e => this.clearNotificationsClicked(e)}>
            Clear Notifications
          </a>} footerComponent={<div className={'uk-text-center' + (this.notifications.length < 1 ? ' hide' : '')}>
            <a className={'no-ajaxy hoverUnderline'} onClick={this.props.onViewAllNotificationsClick}>
              View All Notifications
            </a>
          </div>}>
        {this.notifications.map(notification => {
                const formattedTimestamp = moment_timezone_1.default
                    .utc(notification.created)
                    .tz(timezone)
                    .format('YYYY-MM-DDThh:mm');
                const formattedDate = moment_timezone_1.default
                    .utc(notification.created)
                    .tz(timezone)
                    .format(shortDateFormat);
                return (<li key={notification._id}>
              <a className='item no-ajaxy' onClick={e => this.markNotificationRead(e, notification)}>
                <div className='uk-clearfix'>
                  {notification.unread && <div className={'messageUnread'}/>}
                  {notification.type === 0 && (<div className={'messageIcon left'}>
                      <i className='fa-solid fa-check green'/>
                    </div>)}
                  {notification.type === 1 && (<div className={'messageIcon left'}>
                      <i className='fa fa-comment-o green' style={{ marginTop: '-5px' }}/>
                    </div>)}
                  {notification.type === 2 && (<div className={'messageIcon left'}>
                      <i className='fa fa-exclamation red'/>
                    </div>)}
                  <div className='messageAuthor'>
                    <strong>{notification.title}</strong>
                  </div>
                  <div className='messageSnippet'>
                    <span>{notification.message}</span>
                  </div>
                  <div className='messageDate'>
                    <time dateTime={formattedTimestamp} className={'timestamp'}>
                      {formattedDate}
                    </time>
                  </div>
                </div>
              </a>
            </li>);
            }, this)}
      </PDropdown_1.default>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], NotificationsDropdownPartial.prototype, "notifications", void 0);
NotificationsDropdownPartial = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], NotificationsDropdownPartial);
NotificationsDropdownPartial.propTypes = {
    socket: prop_types_1.default.object.isRequired,
    timezone: prop_types_1.default.string.isRequired,
    shortDateFormat: prop_types_1.default.string.isRequired,
    onViewAllNotificationsClick: prop_types_1.default.func.isRequired,
    forwardedRef: prop_types_1.default.any
};
const mapStateToProps = state => ({
    socket: state.shared.socket
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, {}, null, { forwardRef: true })(NotificationsDropdownPartial);
