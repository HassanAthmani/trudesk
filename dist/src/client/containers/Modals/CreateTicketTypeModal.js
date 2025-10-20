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
 *  Updated:    2/3/19 8:28 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const tickets_1 = require("actions/tickets");
const BaseModal_1 = __importDefault(require("./BaseModal"));
const Button_1 = __importDefault(require("components/Button"));
const jquery_1 = __importDefault(require("jquery"));
const helpers_1 = __importDefault(require("lib/helpers"));
class CreateTicketTypeModal extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.state = {
            typeName: ''
        };
    }
    componentDidMount() {
        helpers_1.default.UI.inputs();
        helpers_1.default.formvalidator();
    }
    onTypeNameChanged(e) {
        this.setState({
            typeName: e.target.value
        });
    }
    onCreateTicketTypeSubmit(e) {
        e.preventDefault();
        const $form = (0, jquery_1.default)(e.target);
        if (!$form.isValid(null, null, false))
            return true;
        //  Form is valid... Submit..
        this.props.createTicketType({ name: this.state.typeName });
    }
    render() {
        return (<BaseModal_1.default {...this.props}>
        <form className={'uk-form-stacked'} onSubmit={e => this.onCreateTicketTypeSubmit(e)}>
          <div>
            <h2 className='nomargin mb-5'>Create Ticket Type</h2>
            <p className='uk-text-small uk-text-muted'>Create a ticket type</p>
            <label htmlFor='typeName'>Type name</label>
            <input value={this.state.typeName} onChange={e => this.onTypeNameChanged(e)} type='text' className={'md-input'} name={'typeName'} data-validation='length' data-validation-length='min3' data-validation-error-msg='Please enter a valid type name. Type name must contain at least 3 characters'/>
          </div>
          <div className='uk-modal-footer uk-text-right'>
            <Button_1.default text={'Close'} flat={true} waves={true} extraClass={'uk-modal-close'}/>
            <Button_1.default text={'Create'} style={'success'} type={'submit'}/>
          </div>
        </form>
      </BaseModal_1.default>);
    }
}
CreateTicketTypeModal.propTypes = {
    onTypeCreated: prop_types_1.default.func,
    createTicketType: prop_types_1.default.func.isRequired
};
exports.default = (0, react_redux_1.connect)(null, { createTicketType: tickets_1.createTicketType })(CreateTicketTypeModal);
