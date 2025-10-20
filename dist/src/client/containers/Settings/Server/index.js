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
 *  Updated:    9/18/21 11:41 AM
 *  Copyright (c) 2014-2021. All rights reserved.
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
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const settings_1 = require("actions/settings");
const Button_1 = __importDefault(require("components/Button"));
const SettingItem_1 = __importDefault(require("components/Settings/SettingItem"));
const helpers_1 = __importDefault(require("lib/helpers"));
const axios_1 = __importDefault(require("axios"));
const logger_1 = __importDefault(require("../../../logger"));
const EnableSwitch_1 = __importDefault(require("components/Settings/EnableSwitch"));
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
const uikit_1 = __importDefault(require("uikit"));
let ServerSettingsController = class ServerSettingsController extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.maintenanceModeEnabled = false;
        (0, mobx_1.makeObservable)(this);
        this.state = {
            restarting: false
        };
        this.restartServer = this.restartServer.bind(this);
    }
    componentDidMount() {
        // helpers.UI.inputs()
    }
    componentDidUpdate(prevProps) {
        // helpers.UI.reRenderInputs()
        if (prevProps.settings !== this.props.settings) {
            if (this.maintenanceModeEnabled !== this.getSetting('maintenanceMode'))
                this.maintenanceModeEnabled = this.getSetting('maintenanceMode');
        }
    }
    restartServer() {
        this.setState({ restarting: true });
        const token = document.querySelector('meta[name="csrf-token"]').getAttribute('content');
        axios_1.default
            .post('/api/v1/admin/restart', {}, {
            headers: {
                'CSRF-TOKEN': token
            }
        })
            .catch(error => {
            helpers_1.default.hideLoader();
            logger_1.default.error(error.responseText);
            logger_1.default.error('Unable to restart server. Server must run under PM2 and Account must have admin rights.');
            helpers_1.default.UI.showSnackbar('Unable to restart server. Are you an Administrator?', true);
        })
            .then(() => {
            this.setState({ restarting: false });
        });
    }
    getSetting(stateName) {
        return this.props.settings.getIn(['settings', stateName, 'value'])
            ? this.props.settings.getIn(['settings', stateName, 'value'])
            : '';
    }
    onMaintenanceModeChange(e) {
        const self = this;
        const val = e.target.checked;
        if (val === true) {
            uikit_1.default.modal.confirm(`<h2>Are you sure?</h2>
        <p style="font-size: 15px;">
            <span class="uk-text-danger" style="font-size: 15px;">This will force logout every user and prevent non-administrators from logging in.</span> 
        </p>
        `, () => {
                this.props
                    .updateSetting({
                    name: 'maintenanceMode:enable',
                    value: val,
                    stateName: 'maintenanceMode',
                    noSnackbar: true
                })
                    .then(() => {
                    self.maintenanceModeEnabled = val;
                });
            }, {
                labels: { Ok: 'Yes', Cancel: 'No' },
                confirmButtonClass: 'md-btn-danger'
            });
        }
        else {
            this.props
                .updateSetting({ name: 'maintenanceMode:enable', value: val, stateName: 'maintenanceMode', noSnackbar: true })
                .then(() => {
                self.maintenanceModeEnabled = val;
            });
        }
    }
    render() {
        const { active } = this.props;
        return (<div className={active ? 'active' : 'hide'}>
        <SettingItem_1.default title={'Restart Server'} subtitle={'Restart the Trudesk Instance. '} component={<Button_1.default text={'Restart'} flat={false} waves={true} style={'danger'} extraClass={'right mt-8 mr-5'} onClick={this.restartServer} disabled={this.state.restarting}/>}/>
        <SettingItem_1.default title={'Maintenance Mode'} subtitle={'Only Administrators are allowed to login.'} component={<EnableSwitch_1.default stateName={'maintenanceMode'} label={'Enable'} checked={this.maintenanceModeEnabled} onChange={e => this.onMaintenanceModeChange(e)}/>}/>
      </div>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ServerSettingsController.prototype, "maintenanceModeEnabled", void 0);
ServerSettingsController = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], ServerSettingsController);
ServerSettingsController.propTypes = {
    active: prop_types_1.default.bool.isRequired,
    updateSetting: prop_types_1.default.func.isRequired,
    updateMultipleSettings: prop_types_1.default.func.isRequired,
    settings: prop_types_1.default.object.isRequired
};
const mapStateToProps = state => ({
    settings: state.settings.settings
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { updateSetting: settings_1.updateSetting, updateMultipleSettings: settings_1.updateMultipleSettings })(ServerSettingsController);
