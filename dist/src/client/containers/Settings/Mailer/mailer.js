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
 *  Updated:    2/7/19 1:36 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const axios_1 = __importDefault(require("axios"));
const logger_1 = __importDefault(require("../../../logger"));
const react_redux_1 = require("react-redux");
const settings_1 = require("actions/settings");
const helpers_1 = __importDefault(require("lib/helpers"));
const Button_1 = __importDefault(require("components/Button"));
const SettingItem_1 = __importDefault(require("components/Settings/SettingItem"));
const EnableSwitch_1 = __importDefault(require("components/Settings/EnableSwitch"));
class MailerSettings_Mailer extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.state = {
            mailerSSL: '',
            mailerHost: '',
            mailerPort: '',
            mailerUsername: '',
            mailerPassword: '',
            mailerFrom: ''
        };
    }
    componentDidMount() {
        helpers_1.default.UI.inputs();
    }
    componentDidUpdate() {
        helpers_1.default.UI.reRenderInputs();
    }
    static getDerivedStateFromProps(nextProps, state) {
        if (nextProps.settings) {
            let stateObj = { ...state };
            if (state.mailerSSL === '')
                stateObj.mailerSSL = nextProps.settings.getIn(['settings', 'mailerSSL', 'value']) || '';
            if (!state.mailerHost)
                stateObj.mailerHost = nextProps.settings.getIn(['settings', 'mailerHost', 'value']) || '';
            if (!state.mailerPort)
                stateObj.mailerPort = nextProps.settings.getIn(['settings', 'mailerPort', 'value']) || '';
            if (!state.mailerUsername)
                stateObj.mailerUsername = nextProps.settings.getIn(['settings', 'mailerUsername', 'value']) || '';
            if (!state.mailerPassword)
                stateObj.mailerPassword = nextProps.settings.getIn(['settings', 'mailerPassword', 'value']) || '';
            if (!state.mailerFrom)
                stateObj.mailerFrom = nextProps.settings.getIn(['settings', 'mailerFrom', 'value']) || '';
            return stateObj;
        }
        return null;
    }
    getSetting(name) {
        return this.props.settings.getIn(['settings', name, 'value'])
            ? this.props.settings.getIn(['settings', name, 'value'])
            : '';
    }
    onEnableMailerChanged(e) {
        this.props.updateSetting({
            name: 'mailer:enable',
            stateName: 'mailerEnabled',
            value: e.target.checked,
            noSnackbar: true
        });
    }
    onMailerSSLChanged(e) {
        this.setState({
            mailerSSL: e.target.checked
        });
    }
    onInputValueChanged(e, stateName) {
        this.setState({
            [stateName]: e.target.value
        });
    }
    onMailerSubmit(e) {
        e.preventDefault();
        const mailSettings = [
            { name: 'mailer:host', value: this.state.mailerHost },
            { name: 'mailer:port', value: this.state.mailerPort },
            { name: 'mailer:username', value: this.state.mailerUsername },
            { name: 'mailer:password', value: this.state.mailerPassword },
            { name: 'mailer:from', value: this.state.mailerFrom },
            { name: 'mailer:ssl', value: this.state.mailerSSL }
        ];
        this.props.updateMultipleSettings(mailSettings);
    }
    testMailerSettings(e) {
        e.preventDefault();
        helpers_1.default.UI.showSnackbar('Testing...');
        axios_1.default
            .post('/api/v1/settings/testmailer', {})
            .then(() => {
            helpers_1.default.UI.showSnackbar('Successfully Connected');
        })
            .catch(err => {
            if (!err.response)
                return logger_1.default.error(err);
            helpers_1.default.UI.showSnackbar('Connection Failed. Did you apply settings?', true);
            logger_1.default.error(err.response.data.error, err.response);
        });
    }
    render() {
        return (<SettingItem_1.default title={'Mailer'} subtitle={'Preferences for trudesk to send email notifications to users.'} component={<EnableSwitch_1.default stateName={'mailerEnabled'} label={'Enabled'} onChange={e => this.onEnableMailerChanged(e)} checked={this.getSetting('mailerEnabled')}/>}>
        <form onSubmit={e => this.onMailerSubmit(e)}>
          <div className={'uk-margin-medium-bottom'}>
            <div className={'uk-right'}>
              <EnableSwitch_1.default stateName={'mailerSSL'} label={'Use SSLv3'} style={{ position: 'absolute', top: '5px', right: '-5px', zIndex: '99', margin: '0' }} checked={this.state.mailerSSL} disabled={!this.getSetting('mailerEnabled')} onChange={e => this.onMailerSSLChanged(e)}/>
            </div>
            <label>Mail Server</label>
            <input type='text' className={'md-input md-input-width-medium'} name={'mailerHost'} disabled={!this.getSetting('mailerEnabled')} value={this.state.mailerHost} onChange={e => this.onInputValueChanged(e, 'mailerHost')}/>
          </div>
          <div className='uk-margin-medium-bottom'>
            <label>Port</label>
            <input type='text' className={'md-input md-input-width-medium'} name={'mailerPort'} disabled={!this.getSetting('mailerEnabled')} value={this.state.mailerPort} onChange={e => this.onInputValueChanged(e, 'mailerPort')}/>
          </div>
          <div className='uk-margin-medium-bottom'>
            <label>Auth Username</label>
            <input type='text' className={'md-input md-input-width-medium'} name={'mailerUsername'} disabled={!this.getSetting('mailerEnabled')} value={this.state.mailerUsername} onChange={e => this.onInputValueChanged(e, 'mailerUsername')}/>
          </div>
          <div className='uk-margin-medium-bottom'>
            <label>Auth Password</label>
            <input type='password' className={'md-input md-input-width-medium'} name={'mailerPassword'} disabled={!this.getSetting('mailerEnabled')} value={this.state.mailerPassword} onChange={e => this.onInputValueChanged(e, 'mailerPassword')}/>
          </div>
          <div className='uk-margin-medium-bottom'>
            <label>From Address</label>
            <input type='text' className={'md-input md-input-width-medium'} name={'mailerFrom'} disabled={!this.getSetting('mailerEnabled')} value={this.state.mailerFrom} onChange={e => this.onInputValueChanged(e, 'mailerFrom')}/>
          </div>
          <div className='uk-clearfix'>
            <Button_1.default text={'Test Settings'} type={'button'} flat={true} waves={true} style={'primary'} extraClass={'uk-float-left'} disabled={!this.getSetting('mailerEnabled')} onClick={e => this.testMailerSettings(e)}/>
            <Button_1.default text={'Apply'} type={'submit'} style={'success'} extraClass={'uk-float-right'} disabled={!this.getSetting('mailerEnabled')} waves={true} flat={true}/>
          </div>
        </form>
      </SettingItem_1.default>);
    }
}
MailerSettings_Mailer.propTypes = {
    settings: prop_types_1.default.object.isRequired,
    updateSetting: prop_types_1.default.func.isRequired,
    updateMultipleSettings: prop_types_1.default.func.isRequired
};
const mapStateToProps = state => ({
    settings: state.settings.settings
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { updateSetting: settings_1.updateSetting, updateMultipleSettings: settings_1.updateMultipleSettings })(MailerSettings_Mailer);
