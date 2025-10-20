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
 *  Updated:    2/5/19 1:26 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const some_1 = __importDefault(require("lodash/some"));
const jquery_1 = __importDefault(require("jquery"));
const velocity_1 = __importDefault(require("velocity"));
const BaseModal_1 = __importDefault(require("./BaseModal"));
const Button_1 = __importDefault(require("components/Button"));
const settings_1 = require("actions/settings");
const logger_1 = __importDefault(require("../../logger"));
const index_1 = __importDefault(require("api/index"));
const helpers_1 = __importDefault(require("lib/helpers"));
class AddPriorityToTypeModal extends react_1.default.Component {
    constructor(props) {
        super(props);
    }
    getPriorities() {
        return this.props.settings && this.props.settings.get('priorities')
            ? this.props.settings.get('priorities').toArray()
            : [];
    }
    onAddClick(e, type, priority) {
        e.preventDefault();
        const $addButton = (0, jquery_1.default)(e.target);
        const $check = $addButton.siblings('i.material-icons');
        index_1.default.tickets
            .addPriorityToType({ typeId: type.get('_id'), priority: priority.get('_id') })
            .then(() => {
            (0, velocity_1.default)($addButton, { opacity: 0 }, {
                duration: 350,
                complete: () => {
                    $addButton.addClass('hide');
                }
            });
            if ($check.length > 0) {
                (0, velocity_1.default)($check, { opacity: 1 }, {
                    delay: 360,
                    duration: 200,
                    begin: () => {
                        $check.show();
                    }
                });
            }
            this.props.fetchSettings();
        })
            .catch(error => {
            const errorText = error.response.data.error;
            logger_1.default.error(errorText, error.response);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        });
    }
    render() {
        const { type } = this.props;
        return (<BaseModal_1.default>
        <form className='uk-form-stacked'>
          <div className='uk-margin-medium-bottom uk-clearfix'>
            <h2>Add Priorities</h2>
            <span>Please select the priorities you wish to add to type: {type.get('name')}</span>
          </div>
          <div className='priority-loop zone'>
            {this.getPriorities().map(priority => {
                if ((0, some_1.default)(type.get('priorities').toJS(), priority.toObject())) {
                    return (<div key={priority.get('_id')} className={'z-box uk-clearfix'}>
                    <div className='uk-float-left'>
                      <h5 style={{ color: priority.get('htmlColor'), fontWeight: 'bold' }}>{priority.get('name')}</h5>
                      <p className={'uk-text-muted'}>
                        SLA Overdue: <strong>{priority.get('durationFormatted')}</strong>
                      </p>
                    </div>
                    <div className='uk-float-right'>
                      <i className='material-icons uk-text-success mt-10 mr-15' style={{ fontSize: '28px' }}>
                        check
                      </i>
                    </div>
                  </div>);
                }
                else {
                    return (<div key={priority.get('_id')} className={'z-box uk-clearfix'}>
                    <div className='uk-float-left'>
                      <h5 style={{ color: priority.get('htmlColor'), fontWeight: 'bold' }}>{priority.get('name')}</h5>
                      <p className={'uk-text-muted'}>
                        SLA Overdue: <strong>{priority.get('durationFormatted')}</strong>
                      </p>
                    </div>
                    <div className='uk-float-right'>
                      <a type={'button'} className='uk-button uk-button-success mt-10 mr-10 no-ajaxy' onClick={e => this.onAddClick(e, type, priority)}>
                        Add
                      </a>
                      <i className='material-icons uk-text-success mt-10 mr-15' style={{ display: 'none', opacity: 0, fontSize: '28px' }}>
                        check
                      </i>
                    </div>
                  </div>);
                }
            })}
          </div>
          <div className='uk-modal-footer uk-text-right'>
            <Button_1.default type={'button'} flat={true} waves={true} text={'Close'} extraClass={'uk-modal-close'}/>
          </div>
        </form>
      </BaseModal_1.default>);
    }
}
AddPriorityToTypeModal.propTypes = {
    settings: prop_types_1.default.object.isRequired,
    type: prop_types_1.default.object.isRequired,
    fetchSettings: prop_types_1.default.func.isRequired
};
const mapStateToProps = state => ({
    settings: state.settings.settings
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { fetchSettings: settings_1.fetchSettings })(AddPriorityToTypeModal);
