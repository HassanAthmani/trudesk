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
 *  Updated:    2/3/19 1:20 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const logger_1 = __importDefault(require("../../../logger"));
const jquery_1 = __importDefault(require("jquery"));
const helpers_1 = __importDefault(require("lib/helpers"));
const settings_1 = require("actions/settings");
const tickets_1 = require("actions/tickets");
const common_1 = require("actions/common");
const index_1 = __importDefault(require("api/index"));
const Button_1 = __importDefault(require("components/Button"));
const SettingSubItem_1 = __importDefault(require("components/Settings/SettingSubItem"));
const ButtonGroup_1 = __importDefault(require("components/ButtonGroup"));
const editPriorityPartial_1 = __importDefault(require("./editPriorityPartial"));
class TicketTypeBody extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.prioritiesRef = {};
    }
    componentDidMount() {
        helpers_1.default.UI.inputs();
    }
    handleTypeRename(event) {
        event.preventDefault();
        const name = event.target.name.value;
        index_1.default.tickets
            .renameTicketType(this.props.type.get('_id'), name)
            .then(response => {
            if (response.success)
                helpers_1.default.UI.showSnackbar('Type Updated Successfully');
            this.props.fetchSettings();
        })
            .catch(err => {
            helpers_1.default.UI.showSnackbar(err, true);
        });
    }
    onAddPriorityClick(e, type) {
        this.props.showModal('ADD_PRIORITY_TO_TYPE', { type });
    }
    toggleEditPriority(e, k) {
        const obj = this.prioritiesRef[k];
        const $v = (0, jquery_1.default)(obj).find('.view-priority');
        const $e = (0, jquery_1.default)(obj).find('.edit-priority');
        if ($v && $e) {
            $v.toggleClass('hide');
            $e.toggleClass('hide');
        }
    }
    onRemoveTicketTypePriorityClicked(e, priorityId) {
        e.preventDefault();
        index_1.default.tickets
            .removePriorityFromType({ typeId: this.props.type.get('_id'), priority: priorityId })
            .then(() => {
            helpers_1.default.UI.showSnackbar(`Priority removed from type: ${this.props.type.get('name')}`);
            this.props.fetchSettings();
        })
            .catch(error => {
            if (!error.response) {
                logger_1.default.error(error);
                return;
            }
            const errorText = error.response.data.error;
            logger_1.default.error(errorText, error.response);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        });
    }
    showDeleteTicketTypeModal(e, type) {
        this.props.showModal('DELETE_TICKET_TYPE', { type });
    }
    render() {
        const { type } = this.props;
        return (<div>
        <div className={'ticket-type-general-wrapper'}>
          <h2 className={'text-light'}>General</h2>
          <hr style={{ margin: '5px 0 25px 0' }}/>
          <form onSubmit={e => {
                this.handleTypeRename(e);
            }}>
            <div className='uk-input-group'>
              <label htmlFor='ticket-type-name'>Type Name</label>
              <input name={'name'} type='text' className={'md-input'} defaultValue={type.get('name')}/>
              <div className='uk-input-group-addon'>
                <button type='submit' className={'md-btn md-btn-small'}>
                  Rename
                </button>
              </div>
            </div>
          </form>
        </div>
        <div className='ticket-type-priorities-wrapper uk-margin-medium-top'>
          <h2 className='text-light uk-display-inline-block'>
            Priorities
            <i className='material-icons' style={{ color: '#888', fontSize: '16px', cursor: 'pointer', lineHeight: '18px', marginLeft: '5px' }} data-uk-tooltip="{cls:'long-text'}" title={'Priorities linked to this type. <br /> Editing a priority will update all types linked.'}>
              help
            </i>
          </h2>
          <div className='uk-float-right'>
            <Button_1.default text={'Add'} style={'success'} flat={true} waves={true} onClick={e => this.onAddPriorityClick(e, type)}/>
          </div>
          <hr style={{ margin: '5px 0 25px 0' }}/>
          <div className='priority-loop zone'>
            {type.get('priorities').map(item => {
                return (<div key={item.get('_id')} ref={i => (this.prioritiesRef[item.get('_id')] = i)} className={'z-box uk-clearfix'}>
                  <div className={'view-priority uk-clearfix'}>
                    <SettingSubItem_1.default title={item.get('name')} titleCss={{ color: item.get('htmlColor') }} subtitle={<div>
                          SLA Overdue: <strong>{item.get('durationFormatted')}</strong>
                        </div>} component={<ButtonGroup_1.default classNames={'uk-float-right'}>
                          <Button_1.default text={'Edit'} small={true} onClick={e => this.toggleEditPriority(e, item.get('_id'))}/>
                          <Button_1.default text={'Remove'} small={true} style={'danger'} onClick={e => this.onRemoveTicketTypePriorityClicked(e, item.get('_id'))}/>
                        </ButtonGroup_1.default>}/>
                  </div>
                  <editPriorityPartial_1.default priority={item}/>
                </div>);
            })}
          </div>
        </div>
        <div className={'uk-margin-large-top'}>
          <h2 className='text-light'>Danger Zone</h2>
          <div className='danger-zone'>
            <div className='dz-box uk-clearfix'>
              <div className='uk-float-left'>
                <h5>Delete this type</h5>
                <p>Once you delete a ticket type, there is no going back. Please be certain.</p>
              </div>
              <div className='uk-float-right' style={{ paddingTop: '10px' }}>
                <Button_1.default text={'Delete'} small={true} style={'danger'} onClick={e => this.showDeleteTicketTypeModal(e, type)}/>
              </div>
            </div>
          </div>
        </div>
      </div>);
    }
}
TicketTypeBody.propTypes = {
    type: prop_types_1.default.object.isRequired,
    updatePriority: prop_types_1.default.func.isRequired,
    fetchSettings: prop_types_1.default.func.isRequired,
    showModal: prop_types_1.default.func.isRequired
};
exports.default = (0, react_redux_1.connect)(null, { updatePriority: tickets_1.updatePriority, fetchSettings: settings_1.fetchSettings, showModal: common_1.showModal })(TicketTypeBody);
