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
 *  Updated:    2/21/19 12:03 AM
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
const axios_1 = __importDefault(require("axios"));
const logger_1 = __importDefault(require("../../logger"));
const socketEventConsts_1 = require("serverSocket/socketEventConsts");
const common_1 = require("actions/common");
const BaseModal_1 = __importDefault(require("containers/Modals/BaseModal"));
const Button_1 = __importDefault(require("components/Button"));
const helpers_1 = __importDefault(require("lib/helpers"));
const lib_history_1 = __importDefault(require("lib/lib-history"));
let ViewAllNotificationsModal = class ViewAllNotificationsModal extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.notifications = [];
        (0, mobx_1.makeObservable)(this);
    }
    componentDidMount() {
        helpers_1.default.hideAllpDropDowns();
        axios_1.default
            .get('/api/v2/accounts/profile/notifications')
            .then(res => {
            this.notifications = res.data.notifications;
        })
            .catch(err => {
            helpers_1.default.UI.showSnackbar(`Error: ${err.response}`, true);
            logger_1.default.error(err.response);
        });
    }
    onNotificationClick(e, notification) {
        e.preventDefault();
        if (!notification || !notification.data || !notification.data.ticket || !notification.data.ticket.uid)
            return false;
        this.props.hideModal();
        this.props.socket.emit(socketEventConsts_1.NOTIFICATIONS_MARK_READ, notification._id);
        lib_history_1.default.push(`/tickets/${notification.data.ticket.uid}`);
    }
    render() {
        return (<BaseModal_1.default large={true}>
        <div className='uk-modal-header'>
          <h2>Notifications</h2>
        </div>
        <div className='uk-modal-content' style={{ height: '400px', overflow: 'auto' }}>
          <table className='notificationsTable'>
            <thead>
              <tr>
                <th className={'type'}>Type</th>
                <th className={'title'}>Title</th>
                <th className={'date'}>Date</th>
              </tr>
            </thead>
            <tbody>
              {this.notifications.map(notification => {
                const formattedDate = helpers_1.default.formatDate(notification.created, helpers_1.default.getShortDateFormat() + ' ' + helpers_1.default.getTimeFormat());
                return (<tr key={notification._id} className={'notification-row'} onClick={e => this.onNotificationClick(e, notification)}>
                    <td className={'type'}>
                      <i className='fa fa-2x fa-check'/>
                    </td>
                    <td className={'title'}>
                      <p>{notification.title}</p>
                      <div className={'body'}>{notification.message}</div>
                    </td>
                    <td className={'date'}>
                      <time dateTime={helpers_1.default.formatDate(notification.created, 'YYY-MM-DDThh:mm')}>
                        {formattedDate}
                      </time>
                    </td>
                  </tr>);
            })}
            </tbody>
          </table>
        </div>
        <div className='uk-modal-footer uk-text-right'>
          <Button_1.default text={'Close'} flat={true} waves={true} onClick={() => this.props.hideModal()}/>
        </div>
      </BaseModal_1.default>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ViewAllNotificationsModal.prototype, "notifications", void 0);
ViewAllNotificationsModal = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], ViewAllNotificationsModal);
ViewAllNotificationsModal.propTypes = {
    hideModal: prop_types_1.default.func.isRequired,
    socket: prop_types_1.default.object.isRequired
};
const mapStateToProps = state => ({
    socket: state.shared.socket
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { hideModal: common_1.hideModal })(ViewAllNotificationsModal);
