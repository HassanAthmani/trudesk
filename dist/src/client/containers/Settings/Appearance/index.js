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
const themeColors_1 = __importDefault(require("lib/themeColors"));
const settings_1 = require("actions/settings");
const Button_1 = __importDefault(require("components/Button"));
const SettingItem_1 = __importDefault(require("components/Settings/SettingItem"));
const UploadButtonWithX_1 = __importDefault(require("components/Settings/UploadButtonWithX"));
const SettingSubItem_1 = __importDefault(require("components/Settings/SettingSubItem"));
const SingleSelect_1 = __importDefault(require("components/SingleSelect"));
const ColorSelector_1 = __importDefault(require("components/ColorSelector"));
const zone_1 = __importDefault(require("components/ZoneBox/zone"));
const ZoneBox_1 = __importDefault(require("components/ZoneBox"));
const EnableSwitch_1 = __importDefault(require("components/Settings/EnableSwitch"));
class AppearanceSettings extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.state = {
            selectedColorScheme: 'light',
            themeAutoDark: false,
            themeLight: 'light',
            themeDark: 'noctis'
        };
    }
    componentDidUpdate() {
        const colorScheme = this.calcColorScheme();
        if (this.state.selectedColorScheme !== colorScheme) {
            this.setState({
                selectedColorScheme: colorScheme
            });
        }
        const themeAutoDark = this.getSettingsValue('themeAutoDark');
        if (this.state.themeAutoDark !== themeAutoDark) {
            this.setState({
                themeAutoDark: themeAutoDark
            });
        }
        const themeLight = this.getSettingsValue('themeLight');
        if (this.state.themeLight !== themeLight) {
            this.setState({
                themeLight: themeLight
            });
        }
        const themeDark = this.getSettingsValue('themeDark');
        if (this.state.themeDark !== themeDark) {
            this.setState({
                themeDark: themeDark
            });
        }
    }
    getSettingsValue(name) {
        return this.props.settings.getIn(['settings', name, 'value'])
            ? this.props.settings.getIn(['settings', name, 'value'])
            : '';
    }
    updateSetting(name, value, stateName) {
        this.props.updateSetting({ name, value, stateName });
    }
    calcColorScheme() {
        let colorScheme = 'light';
        if (this.getSettingsValue('colorSecondary') === '#2f3640')
            colorScheme = 'dark';
        else if (this.getSettingsValue('colorHeaderBG') === '#112d4e')
            colorScheme = 'bluejean';
        else if (this.getSettingsValue('colorTertiary') === '#ee2b47')
            colorScheme = 'midnight';
        else if (this.getSettingsValue('colorHeaderBG') === '#2e3238')
            colorScheme = 'moonlight';
        else if (this.getSettingsValue('colorTertiary') === '#f67280')
            colorScheme = 'purplerain';
        else if (this.getSettingsValue('colorHeaderBG') === '#625757')
            colorScheme = 'sandstone';
        else if (this.getSettingsValue('colorHeaderBG') === '#404969')
            colorScheme = 'winterfire';
        else if (this.getSettingsValue('colorHeaderBG') === '#242e42')
            colorScheme = 'noctis';
        return colorScheme;
    }
    onBuiltInColorSelectChange(e) {
        if (!e.target || !e.target.value)
            return;
        this.headerBGColorSelect.setState({ selectedColor: themeColors_1.default[e.target.value].headerBG }, this.headerBGColorSelect.updateColorButton);
        this.headerPrimaryColorSelect.setState({ selectedColor: themeColors_1.default[e.target.value].headerPrimary }, this.headerPrimaryColorSelect.updateColorButton);
        this.primaryColorSelect.setState({ selectedColor: themeColors_1.default[e.target.value].primary }, this.primaryColorSelect.updateColorButton);
        this.secondaryColorSelect.setState({ selectedColor: themeColors_1.default[e.target.value].secondary }, this.secondaryColorSelect.updateColorButton);
        this.tertiaryColorSelect.setState({ selectedColor: themeColors_1.default[e.target.value].tertiary }, this.tertiaryColorSelect.updateColorButton);
        this.quaternaryColorSelect.setState({ selectedColor: themeColors_1.default[e.target.value].quaternary }, this.quaternaryColorSelect.updateColorButton);
    }
    saveColorScheme() {
        const colors = [
            { name: 'color:headerbg', value: this.headerBGColorSelect.state.selectedColor },
            { name: 'color:headerprimary', value: this.headerPrimaryColorSelect.state.selectedColor },
            { name: 'color:primary', value: this.primaryColorSelect.state.selectedColor },
            { name: 'color:secondary', value: this.secondaryColorSelect.state.selectedColor },
            { name: 'color:tertiary', value: this.tertiaryColorSelect.state.selectedColor },
            { name: 'color:quaternary', value: this.quaternaryColorSelect.state.selectedColor }
        ];
        this.props.updateColorScheme(colors);
    }
    render() {
        const { active } = this.props;
        return (<div className={active ? 'active' : 'hide'}>
        <SettingItem_1.default title='Site Logo' subtitle={<div>
              Upload site logo to display in top navigation. <i>Note: Resize to max width of 140px</i>
            </div>} component={<UploadButtonWithX_1.default buttonText={'Upload Logo'} uploadAction={'/settings/general/uploadlogo'} extAllowed={'*.(jpg|jpeg|gif|png)'} showX={this.getSettingsValue('hasCustomLogo')} onXClick={() => {
                    this.updateSetting('gen:customlogo', false, 'hasCustomLogo');
                    setTimeout(() => {
                        window.location.reload();
                    }, 1000);
                }}/>}/>

        <SettingItem_1.default title='Page Logo' subtitle={<div>
              Upload logo to display within page views. <i>Note: Used on login page (min-width: 400px)</i>
            </div>} component={<UploadButtonWithX_1.default buttonText={'Upload Logo'} uploadAction={'/settings/general/uploadpagelogo'} extAllowed={'*.(jpg|jpeg|gif|png)'} showX={this.getSettingsValue('hasCustomPageLogo')} onXClick={() => {
                    this.updateSetting('gen:custompagelogo', false, 'hasCustomPageLogo');
                }}/>}/>

        <SettingItem_1.default title='Favicon' subtitle={'Upload a custom favicon'} component={<UploadButtonWithX_1.default buttonText={'Upload Favicon'} uploadAction={'/settings/general/uploadfavicon'} extAllowed={'*.(jpg|jpeg|gif|png|ico)'} showX={this.getSettingsValue('hasCustomFavicon')} onXClick={() => {
                    this.updateSetting('gen:customfavicon', false, 'hasCustomFavicon');
                    setTimeout(() => {
                        window.location.reload();
                    }, 1000);
                }}/>}/>

        <SettingItem_1.default title='Auto Dark Theme' subtitle={<div>
              Automatically change theme base on system settings. <i>Note: Currently only supports built-in themes</i>
            </div>} component={<EnableSwitch_1.default stateName={'themeAutoDark'} label={'Enable'} checked={this.state.themeAutoDark} onChange={e => {
                    this.updateSetting('theme:autodark', e.target.checked, 'themeAutoDark');
                }}/>}>
          <zone_1.default>
            <ZoneBox_1.default>
              <SettingSubItem_1.default title={'Light Theme'} subtitle={'Light theme to display'} component={<SingleSelect_1.default width='60%' showTextbox={false} items={[
                    { text: 'Light (Default)', value: 'light' },
                    { text: 'Dark', value: 'dark' },
                    { text: 'Noctis', value: 'noctis' },
                    { text: 'Blue Jean', value: 'bluejean' },
                    { text: 'Midnight', value: 'midnight' },
                    { text: 'Moonlight', value: 'moonlight' },
                    { text: 'Purple Rain', value: 'purplerain' },
                    { text: 'Sandstone', value: 'sandstone' },
                    { text: "Winter's Fire", value: 'winterfire' }
                ]} defaultValue={this.state.themeLight} value={this.state.themeLight} onSelectChange={e => {
                    this.updateSetting('theme:light', e.target?.value, 'themeLight');
                }}/>}/>
            </ZoneBox_1.default>
            <ZoneBox_1.default>
              <SettingSubItem_1.default title={'Dark Theme'} subtitle={'Dark theme to display'} component={<SingleSelect_1.default width='60%' showTextbox={false} items={[
                    { text: 'Light (Default)', value: 'light' },
                    { text: 'Dark', value: 'dark' },
                    { text: 'Noctis', value: 'noctis' },
                    { text: 'Blue Jean', value: 'bluejean' },
                    { text: 'Midnight', value: 'midnight' },
                    { text: 'Moonlight', value: 'moonlight' },
                    { text: 'Purple Rain', value: 'purplerain' },
                    { text: 'Sandstone', value: 'sandstone' },
                    { text: "Winter's Fire", value: 'winterfire' }
                ]} defaultValue={this.state.themeDark} value={this.state.themeDark} onSelectChange={e => {
                    this.updateSetting('theme:dark', e.target?.value, 'themeDark');
                }}/>}/>
            </ZoneBox_1.default>
          </zone_1.default>
        </SettingItem_1.default>

        <SettingItem_1.default title='Color Scheme' subtitle='Select the colors for your color scheme.' component={<Button_1.default text={'Save'} flat={true} style={'success'} extraClass={'uk-float-right mt-10'} onClick={() => {
                    this.saveColorScheme();
                }}/>}>
          <zone_1.default>
            <ZoneBox_1.default>
              <SettingSubItem_1.default title='Built-in Color Scheme' subtitle='Select a predefined color scheme' component={<SingleSelect_1.default width='60%' showTextbox={false} items={[
                    { text: 'Light (Default)', value: 'light' },
                    { text: 'Dark', value: 'dark' },
                    { text: 'Noctis', value: 'noctis' },
                    { text: 'Blue Jean', value: 'bluejean' },
                    { text: 'Midnight', value: 'midnight' },
                    { text: 'Moonlight', value: 'moonlight' },
                    { text: 'Purple Rain', value: 'purplerain' },
                    { text: 'Sandstone', value: 'sandstone' },
                    { text: "Winter's Fire", value: 'winterfire' }
                ]} defaultValue={this.state.selectedColorScheme} value={this.state.selectedColorScheme} onSelectChange={e => {
                    this.onBuiltInColorSelectChange(e);
                }}/>}/>
            </ZoneBox_1.default>
            <ZoneBox_1.default>
              <SettingSubItem_1.default title='Header Background' subtitle='Background color of the header' component={<ColorSelector_1.default ref={cs => {
                    this.headerBGColorSelect = cs;
                }} defaultColor={this.getSettingsValue('colorHeaderBG')} parentClass={'uk-width-2-3 uk-float-right'}/>}/>
            </ZoneBox_1.default>
            <ZoneBox_1.default>
              <SettingSubItem_1.default title='Header Primary' subtitle='Text and icon color within the header' component={<ColorSelector_1.default ref={cs => {
                    this.headerPrimaryColorSelect = cs;
                }} defaultColor={this.getSettingsValue('colorHeaderPrimary')} parentClass={'uk-width-2-3 uk-float-right'}/>}/>
            </ZoneBox_1.default>
            <ZoneBox_1.default>
              <SettingSubItem_1.default title='Primary' subtitle='Most text and icons' component={<ColorSelector_1.default ref={cs => {
                    this.primaryColorSelect = cs;
                }} defaultColor={this.getSettingsValue('colorPrimary')} parentClass={'uk-width-2-3 uk-float-right'}/>}/>
            </ZoneBox_1.default>
            <ZoneBox_1.default>
              <SettingSubItem_1.default title='Secondary' subtitle='The main background color' component={<ColorSelector_1.default ref={cs => {
                    this.secondaryColorSelect = cs;
                }} defaultColor={this.getSettingsValue('colorSecondary')} parentClass={'uk-width-2-3 uk-float-right'}/>}/>
            </ZoneBox_1.default>
            <ZoneBox_1.default>
              <SettingSubItem_1.default title='Tertiary' subtitle='Accent color, used for links, some buttons, and notifications' component={<ColorSelector_1.default ref={cs => {
                    this.tertiaryColorSelect = cs;
                }} defaultColor={this.getSettingsValue('colorTertiary')} parentClass={'uk-width-2-3 uk-float-right'}/>}/>
            </ZoneBox_1.default>
            <ZoneBox_1.default>
              <SettingSubItem_1.default title='Quaternary' subtitle='Sidebar background color' component={<ColorSelector_1.default ref={cs => {
                    this.quaternaryColorSelect = cs;
                }} defaultColor={this.getSettingsValue('colorQuaternary')} parentClass={'uk-width-2-3 uk-float-right'}/>}/>
            </ZoneBox_1.default>
          </zone_1.default>
        </SettingItem_1.default>
      </div>);
    }
}
AppearanceSettings.propTypes = {
    active: prop_types_1.default.bool,
    settings: prop_types_1.default.object.isRequired,
    updateSetting: prop_types_1.default.func.isRequired,
    updateMultipleSettings: prop_types_1.default.func.isRequired,
    updateColorScheme: prop_types_1.default.func.isRequired
};
const mapStateToProps = state => ({
    settings: state.settings.settings
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { updateSetting: settings_1.updateSetting, updateMultipleSettings: settings_1.updateMultipleSettings, updateColorScheme: settings_1.updateColorScheme })(AppearanceSettings);
