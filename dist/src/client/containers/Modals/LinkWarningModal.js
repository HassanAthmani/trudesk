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
 *  Updated:    2/6/19 12:30 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const BaseModal_1 = __importDefault(require("./BaseModal"));
const Button_1 = __importDefault(require("components/Button"));
const common_1 = require("actions/common");
class LinkWarningModal extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.proceedToLink = (e, link) => {
            e.preventDefault();
            this.props.hideModal();
            setTimeout(() => {
                window.open(link, '_blank');
            }, 300);
        };
    }
    render() {
        return (<BaseModal_1.default>
        <div>
          <h2>Redirect Warning</h2>
          <p>You are being redirected to a site outside this domain. Proceed with caution.</p>
          <p>
            <strong>{this.props.href}</strong>
          </p>
        </div>
        <div className='uk-modal-footer uk-text-right'>
          <Button_1.default text={'Cancel'} extraClass={'uk-modal-close'} flat={true} waves={true}/>
          <Button_1.default text={'Proceed'} type={'submit'} flat={true} waves={true} style={'danger'} onClick={e => this.proceedToLink(e, this.props.href)}/>
        </div>
      </BaseModal_1.default>);
    }
}
LinkWarningModal.propTypes = {
    hideModal: prop_types_1.default.func.isRequired,
    href: prop_types_1.default.string.isRequired
};
exports.default = (0, react_redux_1.connect)(null, { hideModal: common_1.hideModal })(LinkWarningModal);
