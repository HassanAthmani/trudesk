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
 *  Updated:    2/9/19 1:37 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const Button_1 = __importDefault(require("components/Button"));
const EasyMDE_1 = __importDefault(require("components/EasyMDE"));
const settings_1 = require("actions/settings");
const helpers_1 = __importDefault(require("lib/helpers"));
const SettingItem_1 = __importDefault(require("components/Settings/SettingItem"));
class LegalSettingsContainer extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.state = {
            privacyPolicy: ''
        };
    }
    getSetting(name) {
        return this.props.settings.getIn(['settings', name, 'value'])
            ? this.props.settings.getIn(['settings', name, 'value'])
            : '';
    }
    onSavePrivacyPolicyClicked(e) {
        e.preventDefault();
        console.log(this.state.privacyPolicy);
        this.props
            .updateSetting({
            stateName: 'privacyPolicy',
            name: 'legal:privacypolicy',
            value: this.state.privacyPolicy,
            noSnackbar: true
        })
            .then(() => {
            helpers_1.default.UI.showSnackbar('Privacy Policy Updated');
        });
    }
    render() {
        const { active } = this.props;
        return (<div className={!active ? 'hide' : ''}>
        <SettingItem_1.default title={'Privacy Policy'} subtitle={'Paste in HTML/Text of your privacy policy.'}>
          <div>
            <EasyMDE_1.default defaultValue={this.getSetting('privacyPolicy')} onChange={v => this.setState({ privacyPolicy: v })}/>
          </div>
          <div className='uk-clearfix'>
            <Button_1.default text={'Save'} extraClass={'uk-float-right'} flat={true} style={'success'} waves={true} onClick={e => this.onSavePrivacyPolicyClicked(e)}/>
          </div>
        </SettingItem_1.default>
      </div>);
    }
}
LegalSettingsContainer.propTypes = {
    active: prop_types_1.default.bool,
    settings: prop_types_1.default.object.isRequired,
    updateSetting: prop_types_1.default.func.isRequired
};
const mapStateToProps = state => ({
    settings: state.settings.settings
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { updateSetting: settings_1.updateSetting })(LegalSettingsContainer);
