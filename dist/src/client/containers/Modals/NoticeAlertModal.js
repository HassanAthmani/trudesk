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
 *  Updated:    2/20/19 12:32 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const common_1 = require("actions/common");
const Button_1 = __importDefault(require("components/Button"));
const BaseModal_1 = __importDefault(require("containers/Modals/BaseModal"));
const helpers_1 = __importDefault(require("lib/helpers"));
const jscookie_1 = __importDefault(require("jscookie"));
class NoticeAlertModal extends react_1.default.Component {
    onConfirmClick(e) {
        e.preventDefault();
        // Set Cookie
        const expiresDate = new Date();
        expiresDate.setDate(expiresDate.getDate() + 1);
        jscookie_1.default.set(this.props.noticeCookieName, 'false', { expires: expiresDate });
        this.props.hideModal('NOTICE_ALERT');
    }
    render() {
        const { notice, shortDateFormat, timeFormat } = this.props;
        const dateFormat = shortDateFormat + ', ' + timeFormat;
        return (<BaseModal_1.default {...this.props} options={{ bgclose: false }} large={true}>
        <div>
          <div style={{
                width: '100%',
                height: '50px',
                backgroundColor: notice.color,
                marginBottom: '5px',
                position: 'absolute',
                top: 0,
                left: 0,
                padding: '7px 25px'
            }}>
            <h4 style={{ fontSize: '24px', marginTop: '7px', fontWeight: '300', color: notice.fontColor }}>
              {notice.name}
            </h4>
          </div>
          <div style={{ paddingBottom: '25px' }}>
            <p style={{ marginTop: '50px', color: '#222', fontSize: '18px', paddingBottom: '15px' }}>
              {helpers_1.default.formatDate(notice.activeDate, dateFormat)}
              <br />
              Important: {notice.message}
            </p>
            <Button_1.default text={'Confirm'} flat={true} style={'success'} extraClass={'uk-float-right'} styleOverride={{ marginBottom: 0 }} waves={true} onClick={e => this.onConfirmClick(e)}/>
          </div>
        </div>
      </BaseModal_1.default>);
    }
}
NoticeAlertModal.propTypes = {
    notice: prop_types_1.default.object.isRequired,
    noticeCookieName: prop_types_1.default.string.isRequired,
    shortDateFormat: prop_types_1.default.string.isRequired,
    timeFormat: prop_types_1.default.string.isRequired,
    hideModal: prop_types_1.default.func.isRequired
};
exports.default = (0, react_redux_1.connect)(null, { hideModal: common_1.hideModal })(NoticeAlertModal);
