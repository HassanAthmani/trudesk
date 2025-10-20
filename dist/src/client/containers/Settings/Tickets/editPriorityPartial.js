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
 *  Updated:    2/5/19 3:16 AM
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
const ColorSelector_1 = __importDefault(require("components/ColorSelector"));
const Button_1 = __importDefault(require("components/Button"));
const settings_1 = require("actions/settings");
const tickets_1 = require("actions/tickets");
class EditPriorityPartial extends react_1.default.Component {
    constructor(props) {
        super(props);
    }
    toggleEditPriority() {
        const $parent = (0, jquery_1.default)(this.editPriorityRef).parent();
        const $v = $parent.find('.view-priority');
        const $e = $parent.find('.edit-priority');
        if ($v && $e) {
            $v.toggleClass('hide');
            $e.toggleClass('hide');
        }
    }
    onSubmitEditPriority(e, priority) {
        e.preventDefault();
        const $form = (0, jquery_1.default)(e.target);
        if (!$form.isValid(null, null, false))
            return true;
        const id = priority.get('_id');
        const name = e.target.name.value;
        const overdueIn = e.target.overdueIn.value;
        const htmlColor = e.target.htmlColor.value;
        this.props.updatePriority({ id, name, overdueIn, htmlColor }).then(() => {
            this.toggleEditPriority();
        });
    }
    render() {
        const { priority } = this.props;
        return (<div className='edit-priority hide' style={{ paddingTop: '2px' }} ref={i => (this.editPriorityRef = i)}>
        <form onSubmit={e => this.onSubmitEditPriority(e, priority)}>
          <div className='uk-grid uk-grid-collapse uk-clearfix'>
            <div className='uk-width-1-4'>
              <label>Priority Name</label>
              <input name={'name'} type='text' className={'md-input'} defaultValue={priority.get('name')}/>
            </div>
            <div className='uk-width-1-4 uk-padding-small-sides'>
              <label>SLA Overdue (minutes)</label>
              <input name={'overdueIn'} type='text' className={'md-input'} defaultValue={priority.get('overdueIn')}/>
            </div>
            <div className='uk-width-1-4 uk-padding-small-sides'>
              <ColorSelector_1.default inputName={'htmlColor'} defaultColor={priority.get('htmlColor')} hideRevert={true} validationEnabled={true}/>
            </div>
            <div className='uk-width-1-4'>
              <div className='md-btn-group uk-float-right uk-text-right mt-5'>
                <Button_1.default small={true} text={'Cancel'} onClick={() => this.toggleEditPriority()}/>
                <Button_1.default text={'Save'} small={true} style={'success'} type={'submit'}/>
              </div>
            </div>
          </div>
        </form>
      </div>);
    }
}
EditPriorityPartial.propTypes = {
    priority: prop_types_1.default.object.isRequired,
    fetchSettings: prop_types_1.default.func.isRequired,
    updatePriority: prop_types_1.default.func.isRequired
};
exports.default = (0, react_redux_1.connect)(null, { fetchSettings: settings_1.fetchSettings, updatePriority: tickets_1.updatePriority })(EditPriorityPartial);
