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
 *  Updated:    3/3/19 1:03 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var MailerSettingsTemplates_1;
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const settings_1 = require("actions/settings");
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
const logger_1 = __importDefault(require("../../../logger"));
const axios_1 = __importDefault(require("axios"));
const Button_1 = __importDefault(require("components/Button"));
const SettingItem_1 = __importDefault(require("components/Settings/SettingItem"));
const EnableSwitch_1 = __importDefault(require("components/Settings/EnableSwitch"));
const SplitSettingsPanel_1 = __importDefault(require("components/Settings/SplitSettingsPanel"));
const helpers_1 = __importDefault(require("lib/helpers"));
const zone_1 = __importDefault(require("components/ZoneBox/zone"));
const ZoneBox_1 = __importDefault(require("components/ZoneBox"));
const templateBody = ({ template, handleSaveSubject, handleOpenEditor }) => (<div>
    <h3 className={'font-light mb-5'}>Template Description</h3>
    <p className='mb-10' style={{ fontSize: '13px' }}>
      {template.description}
    </p>
    <hr className='uk-margin-medium-bottom'/>
    <form onSubmit={handleSaveSubject}>
      <input name={'id'} type='hidden' value={template._id}/>
      <div className='uk-input-group'>
        <div className='md-input-wrapper'>
          <label>Mail Subject</label>
          <input name={'subject'} type='text' className={'md-input'} defaultValue={template.subject}/>
        </div>
        <span className='uk-input-group-addon'>
          <Button_1.default type={'submit'} text={'Save'} small={true}/>
        </span>
      </div>
    </form>

    <zone_1.default extraClass={'uk-margin-medium-top'}>
      <ZoneBox_1.default>
        <div className={'uk-float-left'}>
          <h6 style={{ margin: 0, fontSize: '16px', lineHeight: '14px' }}>Edit Template (Disabled)</h6>
          <h5 className={'uk-text-muted'} style={{ margin: '2px 0 0 0', fontSize: '12px' }}>
            Customize template - Currently disabled
          </h5>
        </div>
        <div className='uk-float-right uk-width-1-3 uk-clearfix'>
          <div className='uk-width-1-1 uk-float-right' style={{ textAlign: 'right' }}>
            <button className={'md-btn md-btn-small right disabled'} style={{ textTransform: 'none' }} onClick={handleOpenEditor} disabled={true}>
              Open Editor
            </button>
          </div>
        </div>
      </ZoneBox_1.default>
    </zone_1.default>
  </div>);
templateBody.propTypes = {
    template: prop_types_1.default.object.isRequired,
    handleSaveSubject: prop_types_1.default.func.isRequired,
    handleOpenEditor: prop_types_1.default.func.isRequired
};
let MailerSettingsTemplates = MailerSettingsTemplates_1 = class MailerSettingsTemplates extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.betaEnabled = false;
        this.templates = [];
        (0, mobx_1.makeObservable)(this);
    }
    componentDidMount() {
        helpers_1.default.UI.inputs();
    }
    componentDidUpdate(prevProps) {
        helpers_1.default.UI.reRenderInputs();
        if (prevProps.settings !== this.props.settings) {
            if (this.betaEnabled !== this.getSetting('emailBeta'))
                this.betaEnabled = this.getSetting('emailBeta');
            if (this.props.settings.get('mailTemplates').toArray() !== this.templates) {
                this.templates = this.props.settings.get('mailTemplates').toArray();
            }
        }
    }
    getSetting(name) {
        return this.props.settings.getIn(['settings', name, 'value']) !== undefined
            ? this.props.settings.getIn(['settings', name, 'value'])
            : '';
    }
    onEmailBetaChange(e) {
        const self = this;
        const val = e.target.checked;
        this.props.updateSetting({ name: 'beta:email', value: val, stateName: 'betaEmail', noSnackbar: true }).then(() => {
            self.betaEnabled = val;
        });
    }
    onSaveSubject(e) {
        e.preventDefault();
        const subject = e.target.subject;
        if (!subject)
            return;
        axios_1.default
            .put(`/api/v1/settings/mailer/template/${e.target.id.value}`, {
            subject: subject.value
        })
            .then(res => {
            if (res.data && res.data.success)
                helpers_1.default.UI.showSnackbar('Template subject saved successfully');
        })
            .catch(error => {
            const errorText = error.response ? error.response.error : error;
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
            logger_1.default.error(errorText, error);
        });
    }
    static onOpenEditor(e, name) {
        e.preventDefault();
        const url = `/settings/editor/${name}/`;
        History.pushState(null, null, url);
    }
    mapTemplateMenu() {
        return this.templates.map((template, idx) => {
            const templateJS = template.toJS();
            return {
                key: idx,
                title: template.get('displayName'),
                bodyComponent: templateBody({
                    template: templateJS,
                    handleSaveSubject: e => this.onSaveSubject(e),
                    handleOpenEditor: e => MailerSettingsTemplates_1.onOpenEditor(e, templateJS.name)
                })
            };
        });
    }
    render() {
        const mappedValues = this.mapTemplateMenu();
        return (<div>
        <SettingItem_1.default title={'Enable New Email Templates'} subtitle={<div>
              The new email notification system is currently in beta. Please See{' '}
              <a href='https://forum.trudesk.io/t/beta-email-notification-templates'>Email Notification Templates</a>{' '}
              for more information.
            </div>} component={<EnableSwitch_1.default stateName={'emailBeta'} label={'Enable'} checked={this.betaEnabled} onChange={e => this.onEmailBetaChange(e)}/>}/>
        <SplitSettingsPanel_1.default title={'Notification Templates'} subtitle={<div>
              Customize email notification templates.
              <strong> Note: Not all templates have been converted for the beta</strong>
            </div>} rightComponent={<h4 className={'uk-display-block uk-text-danger mt-20 mr-20'}>BETA FEATURE</h4>} menuItems={mappedValues}/>
      </div>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], MailerSettingsTemplates.prototype, "betaEnabled", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], MailerSettingsTemplates.prototype, "templates", void 0);
MailerSettingsTemplates = MailerSettingsTemplates_1 = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], MailerSettingsTemplates);
MailerSettingsTemplates.propTypes = {
    updateSetting: prop_types_1.default.func.isRequired,
    settings: prop_types_1.default.object.isRequired
};
const mapStateToProps = state => ({
    settings: state.settings.settings
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { updateSetting: settings_1.updateSetting })(MailerSettingsTemplates);
