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
 *  Updated:    2/4/19 1:44 AM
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
const SingleSelect_1 = __importDefault(require("components/SingleSelect"));
const helpers_1 = __importDefault(require("lib/helpers"));
class DeleteTicketTypeModal extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.state = {
            selectedType: ''
        };
    }
    getTicketTypes() {
        return this.props.settings && this.props.settings.get('ticketTypes')
            ? this.props.settings.get('ticketTypes').toArray()
            : [];
    }
    onSelectChanged(e) {
        this.setState({
            selectedType: e.target.value
        });
    }
    onFormSubmit(e) {
        e.preventDefault();
        if (!this.state.selectedType) {
            helpers_1.default.UI.showSnackbar('Unable to get new ticket type. Aborting...', true);
            return true;
        }
        this.props.deleteTicketType(this.props.type.get('_id'), this.state.selectedType);
    }
    render() {
        const { type } = this.props;
        const mappedTypes = this.getTicketTypes()
            .filter(obj => {
            return type.get('name') !== obj.get('name');
        })
            .map(item => {
            return { text: item.get('name'), value: item.get('_id') };
        });
        return (<BaseModal_1.default {...this.props} options={{ bgclose: false }}>
        <form className={'uk-form-stacked'} onSubmit={e => this.onFormSubmit(e)}>
          <div className='uk-margin-medium-bottom uk-clearfix'>
            <h2>Remove Ticket Type</h2>
            <span>
              Please select the ticket type you wish to reassign tickets to in order to delete this ticket type.
            </span>
            {/*<hr style={{ margin: '10px 0' }} />*/}
          </div>
          <div className='uk-margin-medium-bottom uk-clearfix'>
            <div className='uk-float-left' style={{ width: '100%' }}>
              <label className={'uk-form-label nopadding nomargin'}>Type</label>
              <SingleSelect_1.default showTextbox={false} items={mappedTypes} onSelectChange={e => this.onSelectChanged(e)} value={this.state.selectedType}/>
            </div>
          </div>
          <div className='uk-margin-medium-bottom uk-clearfix'>
            <span className='uk-text-danger'>
              WARNING: This will change all tickets with type <strong>{type.get('name')}</strong> to the selected ticket
              type.
              <br />
              <strong>This is permanent!</strong>
            </span>
          </div>
          <div className='uk-modal-footer uk-text-right'>
            <Button_1.default text={'Cancel'} flat={true} waves={true} extraClass={'uk-modal-close'}/>
            <Button_1.default text={'Delete'} style={'danger'} flat={true} type={'submit'}/>
          </div>
        </form>
      </BaseModal_1.default>);
    }
}
DeleteTicketTypeModal.propTypes = {
    type: prop_types_1.default.object.isRequired,
    settings: prop_types_1.default.object.isRequired,
    deleteTicketType: prop_types_1.default.func.isRequired
};
const mapStateToProps = state => ({
    settings: state.settings.settings
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { deleteTicketType: tickets_1.deleteTicketType })(DeleteTicketTypeModal);
