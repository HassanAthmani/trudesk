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
const tickets_1 = require("actions/tickets");
class CreateTagModal extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.state = {
            name: ''
        };
    }
    onNameChange(e) {
        this.setState({
            name: e.target.value
        });
    }
    onSubmit(e) {
        e.preventDefault();
        if (this.props.page === 'settings')
            return this.props.createTag({ name: this.state.name, currentPage: this.props.currentPage });
        this.props.createTag({ name: this.state.name });
    }
    render() {
        return (<BaseModal_1.default>
        <form className='uk-form-stacked' onSubmit={e => this.onSubmit(e)}>
          <div>
            <h2 className={'nomargin mb-5'}>Create Tag</h2>
            <p className='uk-text-muted'>Tags categorize tickets, making it easy to identify issues</p>

            <label>Tag Name</label>
            <input type='text' className={'md-input'} name={'name'} data-validation='length' data-validation-length='min2' data-validation-error-msg='Please enter a valid tag name. Tag name must contain at least 2 characters.' value={this.state.name} onChange={e => this.onNameChange(e)}/>
          </div>
          <div className='uk-modal-footer uk-text-right'>
            <Button_1.default text={'Close'} extraClass={'uk-modal-close'} flat={true} waves={true}/>
            <Button_1.default text={'Create'} type={'submit'} flat={true} waves={true} style={'success'}/>
          </div>
        </form>
      </BaseModal_1.default>);
    }
}
CreateTagModal.propTypes = {
    createTag: prop_types_1.default.func.isRequired,
    page: prop_types_1.default.string,
    currentPage: prop_types_1.default.number
};
exports.default = (0, react_redux_1.connect)(null, { createTag: tickets_1.createTag })(CreateTagModal);
