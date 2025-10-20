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
 *  Updated:    2/3/19 8:15 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const jquery_1 = __importDefault(require("jquery"));
const uikit_1 = __importDefault(require("uikit"));
const common_1 = require("actions/common");
class BaseModal extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.state = {
            modal: null
        };
        this.clearModal = this.clearModal.bind(this);
    }
    componentDidMount() {
        this.setState({
            modal: uikit_1.default.modal(this.modal, this.props.options)
        }, () => {
            this.state.modal.show();
            (0, jquery_1.default)(this.modal).on('hide.uk.modal', this.clearModal);
        });
    }
    show() {
        if (this.state.modal)
            this.state.modal.show();
    }
    hide() {
        this.props.hideModal();
    }
    clearModal() {
        this.props.clearModal();
    }
    render() {
        return (<div id={'uk-modal'} className={'uk-modal' + (this.props.parentExtraClass ? ' ' + this.props.parentExtraClass : '')} ref={i => (this.modal = i)} data-modal-tag={this.props.modalTag}>
        <div className={'uk-modal-dialog' +
                (this.props.large ? ' uk-modal-dialog-large' : '') +
                (this.props.extraClass ? ' ' + this.props.extraClass : '')}>
          {this.props.children}
        </div>
      </div>);
    }
}
BaseModal.propTypes = {
    large: prop_types_1.default.bool,
    options: prop_types_1.default.object,
    modalTag: prop_types_1.default.string,
    hideModal: prop_types_1.default.func.isRequired,
    clearModal: prop_types_1.default.func.isRequired,
    parentExtraClass: prop_types_1.default.string,
    extraClass: prop_types_1.default.string,
    children: prop_types_1.default.oneOfType([prop_types_1.default.arrayOf(prop_types_1.default.node), prop_types_1.default.node]).isRequired
};
exports.default = (0, react_redux_1.connect)(null, { hideModal: common_1.hideModal, clearModal: common_1.clearModal })(BaseModal);
