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
 *  Updated:    2/5/19 12:26 AM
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
const SingleSelect_1 = __importDefault(require("components/SingleSelect"));
const Button_1 = __importDefault(require("components/Button"));
const tickets_1 = require("actions/tickets");
const helpers_1 = __importDefault(require("lib/helpers"));
class DeletePriorityModal extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.state = {
            selectedPriority: ''
        };
    }
    onSubmit(e) {
        e.preventDefault();
        if (!this.state.selectedPriority) {
            helpers_1.default.UI.showSnackbar('Unable to get new priority. Aborting...', true);
            return true;
        }
        this.props.deletePriority({ id: this.props.priority.get('_id'), newPriority: this.state.selectedPriority });
    }
    getPriorities() {
        return this.props.settings && this.props.settings.get('priorities')
            ? this.props.settings.get('priorities').toArray()
            : [];
    }
    onSelectChanged(e) {
        this.setState({
            selectedPriority: e.target.value
        });
    }
    render() {
        const { priority } = this.props;
        const mappedPriorities = this.getPriorities()
            .filter(obj => {
            return priority.get('name') !== obj.get('name');
        })
            .map(p => {
            return { text: p.get('name'), value: p.get('_id') };
        });
        return (<BaseModal_1.default>
        <div>
          <form onSubmit={e => this.onSubmit(e)}>
            <div className='uk-margin-medium-bottom uk-clearfix'>
              <h2>Remove Priority</h2>
              <span>Please select the priority you wish to reassign tickets to in order to delete this priority</span>
              <hr style={{ margin: '10px 0' }}/>
            </div>
            <div className='uk-margin-medium-bottom uk-clearfix'>
              <div className='uk-float-left' style={{ width: '100%' }}>
                <label className={'uk-form-label'}>Priority</label>
                <SingleSelect_1.default items={mappedPriorities} showTextbox={false} width={'100%'} value={this.state.selectedPriority} onSelectChange={e => this.onSelectChanged(e)}/>
              </div>
            </div>
            <div className='uk-margin-medium-bottom uk-clearfix'>
              <span className='uk-text-danger'>
                WARNING: This will change all tickets with a priority of: <strong>{priority.get('name')}</strong> to the
                selected priority above.
              </span>
            </div>
            <div className='uk-modal-footer uk-text-right'>
              <Button_1.default type={'button'} flat={true} waves={true} text={'Cancel'} extraClass={'uk-modal-close'}/>
              <Button_1.default type={'submit'} flat={true} waves={true} text={'Delete'} style={'danger'}/>
            </div>
          </form>
        </div>
      </BaseModal_1.default>);
    }
}
DeletePriorityModal.propTypes = {
    priority: prop_types_1.default.object.isRequired,
    settings: prop_types_1.default.object.isRequired,
    deletePriority: prop_types_1.default.func.isRequired
};
const mapStateToProps = state => ({
    settings: state.settings.settings
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { deletePriority: tickets_1.deletePriority })(DeletePriorityModal);
