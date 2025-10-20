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
 *  Updated:    1/20/19 4:46 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const moment_timezone_1 = __importDefault(require("moment-timezone"));
const settings_1 = require("actions/settings");
const SettingItem_1 = __importDefault(require("components/Settings/SettingItem"));
const InputWithSave_1 = __importDefault(require("components/Settings/InputWithSave"));
const SingleSelect_1 = __importDefault(require("components/SingleSelect"));
const EnableSwitch_1 = __importDefault(require("components/Settings/EnableSwitch"));
const SettingSubItem_1 = __importDefault(require("components/Settings/SettingSubItem"));
const zone_1 = __importDefault(require("components/ZoneBox/zone"));
const ZoneBox_1 = __importDefault(require("components/ZoneBox"));
class GeneralSettings extends react_1.default.Component {
    constructor(props) {
        super(props);
    }
    componentDidMount() { }
    componentWillUnmount() { }
    getSettingsValue(name) {
        return this.props.settings.getIn(['settings', name, 'value'])
            ? this.props.settings.getIn(['settings', name, 'value'])
            : '';
    }
    updateSetting(stateName, name, value) {
        this.props.updateSetting({ stateName, name, value });
    }
    getTimezones() {
        return moment_timezone_1.default.tz
            .names()
            .map(function (name) {
            const year = new Date().getUTCFullYear();
            const timezoneAtBeginningOfyear = moment_timezone_1.default.tz(year + '-01-01', name);
            return {
                utc: timezoneAtBeginningOfyear.utcOffset(),
                text: '(GMT' + timezoneAtBeginningOfyear.format('Z') + ') ' + name,
                value: name
            };
        })
            .sort(function (a, b) {
            return a.utc - b.utc;
        });
    }
    onTimezoneChange(e) {
        if (e.target.value)
            this.updateSetting('timezone', 'gen:timezone', e.target.value);
    }
    render() {
        const { active } = this.props;
        const SiteTitle = (<InputWithSave_1.default stateName='siteTitle' settingName='gen:sitetitle' initialValue={this.getSettingsValue('siteTitle')}/>);
        const SiteUrl = (<InputWithSave_1.default stateName='siteUrl' settingName='gen:siteurl' initialValue={this.getSettingsValue('siteUrl')}/>);
        const Timezone = (<SingleSelect_1.default stateName='timezone' settingName='gen:timezone' items={this.getTimezones()} defaultValue={this.getSettingsValue('timezone')} onSelectChange={e => {
                this.onTimezoneChange(e);
            }} showTextbox={true}/>);
        return (<div className={active ? 'active' : 'hide'}>
        <SettingItem_1.default title='Site Title' subtitle={<div>
              Title of site. Used as page title. <i>default: Trudesk</i>
            </div>} component={SiteTitle}/>
        <SettingItem_1.default title='Site Url' subtitle={<div>
              Publicly accessible URL of this site. <i>ex: {this.props.viewdata.get('hosturl')}</i>
            </div>} component={SiteUrl}/>
        <SettingItem_1.default title='Server Timezone' subtitle='Set the local server timezone for date display' tooltip='User can override in user profile. Requires Server Restart' component={Timezone}/>
        <SettingItem_1.default title='Time & Date Format' subtitle={<a href='https://momentjs.com/docs/#/displaying/format/' rel='noopener noreferrer' target='_blank'>
              Moment.js Format Options
            </a>}>
          <zone_1.default>
            <ZoneBox_1.default>
              <SettingSubItem_1.default title='Time Format' subtitle='Set the format for time display' component={<InputWithSave_1.default stateName='timeFormat' settingName='gen:timeFormat' initialValue={this.getSettingsValue('timeFormat')} width={'60%'}/>}/>
            </ZoneBox_1.default>
            <ZoneBox_1.default>
              <SettingSubItem_1.default title='Short Date Format' subtitle='Set the format for short dates' component={<InputWithSave_1.default stateName='shortDateFormat' settingName='gen:shortDateFormat' initialValue={this.getSettingsValue('shortDateFormat')} width={'60%'}/>}/>
            </ZoneBox_1.default>
            <ZoneBox_1.default>
              <SettingSubItem_1.default title='Long Date Format' subtitle='Set the format for long dates' component={<InputWithSave_1.default stateName='longDateFormat' settingName='gen:longDateFormat' initialValue={this.getSettingsValue('longDateFormat')} width={'60%'}/>}/>
            </ZoneBox_1.default>
          </zone_1.default>
        </SettingItem_1.default>
      </div>);
    }
}
GeneralSettings.propTypes = {
    active: prop_types_1.default.bool,
    updateSetting: prop_types_1.default.func.isRequired,
    viewdata: prop_types_1.default.object.isRequired,
    settings: prop_types_1.default.object.isRequired
};
const mapStateToProps = state => ({
    viewdata: state.common.viewdata,
    settings: state.settings.settings
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { updateSetting: settings_1.updateSetting })(GeneralSettings);
