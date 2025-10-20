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
 *  Updated:    4/14/19 2:25 AM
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
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
const settings_1 = require("actions/settings");
const Button_1 = __importDefault(require("components/Button"));
const SettingItem_1 = __importDefault(require("components/Settings/SettingItem"));
const EnableSwitch_1 = __importDefault(require("components/Settings/EnableSwitch"));
const logger_1 = __importDefault(require("../../../logger"));
const axios_1 = __importDefault(require("api/axios"));
const helpers_1 = __importDefault(require("lib/helpers"));
const uikit_1 = __importDefault(require("uikit"));
let ElasticsearchSettingsContainer = class ElasticsearchSettingsContainer extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.esStatus = 'Not Configured';
        this.esStatusClass = '';
        this.indexCount = 0;
        this.inSyncText = 'Not Configured';
        this.inSyncClass = '';
        this.disableRebuild = false;
        (0, mobx_1.makeObservable)(this);
        this.state = {
            host: false,
            port: '',
            configured: false
        };
        this.getStatus = this.getStatus.bind(this);
        this.rebuildIndex = this.rebuildIndex.bind(this);
    }
    static getDerivedStateFromProps(nextProps, state) {
        if (nextProps.settings) {
            let stateObj = { ...state };
            if (state.host === false)
                stateObj.host = nextProps.settings.getIn(['settings', 'elasticSearchHost', 'value']) || false;
            if (!state.port)
                stateObj.port = nextProps.settings.getIn(['settings', 'elasticSearchPort', 'value']) || '';
            if (!state.configured)
                stateObj.configured = nextProps.settings.getIn(['settings', 'elasticSearchConfigured', 'value']) || false;
            return stateObj;
        }
        return null;
    }
    componentDidMount() {
        helpers_1.default.UI.inputs();
    }
    componentDidUpdate() {
        helpers_1.default.UI.reRenderInputs();
        if (!this.loaded && this.state.configured) {
            this.getStatus();
            this.loaded = true;
        }
    }
    getSetting(name) {
        return this.props.settings.getIn(['settings', name, 'value'])
            ? this.props.settings.getIn(['settings', name, 'value'])
            : '';
    }
    onEnableChanged(e) {
        const checked = e.target.checked;
        const self = this;
        this.props
            .updateSetting({
            stateName: 'elasticSearchEnabled',
            name: 'es:enable',
            value: checked,
            noSnackbar: true
        })
            .then(() => {
            if (checked && this.state.host && this.state.port) {
                this.setState({ configured: true }, () => {
                    this.getStatus();
                });
            }
            else {
                this.setState({ configured: false }, () => {
                    self.esStatus = 'Not Configured';
                    self.esStatusClass = '';
                    self.inSyncText = 'Not Configured';
                    self.inSyncClass = '';
                    self.indexCount = 0;
                });
            }
        });
    }
    onInputChanged(e, settingName) {
        this.setState({
            [settingName]: e.target.value
        });
    }
    onFormSubmit(e) {
        e.preventDefault();
        const payload = [
            { name: 'es:host', value: this.state.host },
            { name: 'es:port', value: this.state.port }
        ];
        this.props.updateMultipleSettings(payload);
    }
    getStatus() {
        const self = this;
        // self.esStatus = 'Please Wait...'
        // self.inSyncText = 'Please Wait...'
        // if (!this.state.configured) {
        //   this.esStatus = 'Not Configured'
        //   this.indexCount = 0
        //   this.inSyncText = 'Not Configured'
        //   this.inSyncClass = ''
        //
        //   return false
        // }
        axios_1.default
            .get('/api/v2/es/status')
            .then(res => {
            const data = res.data;
            if (data.status.isRebuilding) {
                self.esStatus = 'Rebuilding...';
                self.esStatusClass = '';
            }
            else
                self.esStatus = data.status.esStatus;
            if (self.esStatus.toLowerCase() === 'connected')
                self.esStatusClass = 'text-success';
            else if (self.esStatus.toLowerCase() === 'error')
                self.esStatusClass = 'text-danger';
            self.indexCount = data.status.indexCount.toLocaleString();
            if (data.status.inSync) {
                self.inSyncText = 'In Sync';
                self.inSyncClass = 'bg-success';
            }
            else {
                self.inSyncText = 'Out of Sync';
                self.inSyncClass = 'bg-warn';
            }
            if (data.status.isRebuilding) {
                setTimeout(self.getStatus, 3000);
                self.disableRebuild = true;
            }
            else
                self.disableRebuild = false;
        })
            .catch(err => {
            this.esStatus = 'Error';
            this.esStatusClass = 'text-danger';
            this.inSyncText = 'Unknown';
            this.inSyncClass = '';
            if (err.error && err.error.message)
                helpers_1.default.UI.showSnackbar('Error: ' + err.error.message, true);
            else
                helpers_1.default.UI.showSnackbar('Error: An unknown error occurred. Check Console.', true);
            logger_1.default.error(err);
        });
    }
    rebuildIndex() {
        const self = this;
        uikit_1.default.modal.confirm('Are you sure you want to rebuild the index?', function () {
            self.esStatus = 'Rebuilding...';
            self.inSyncText = 'Out of Sync';
            self.inSyncClass = 'bg-warn';
            self.indexCount = 0;
            axios_1.default
                .get('/api/v2/es/rebuild')
                .then(() => {
                self.esStatus = 'Rebuilding...';
                // $scope.esStatusClass = 'text-warning';
                helpers_1.default.UI.showSnackbar('Rebuilding Index...', false);
                self.disableRebuild = true;
                setTimeout(self.getStatus, 3000);
            })
                .catch(function (err) {
                logger_1.default.error('[trudesk:settings:es:RebuildIndex]', err);
                helpers_1.default.UI.showSnackbar('Error: An unknown error occurred. Check Console.', true);
            });
        }, {
            labels: { Ok: 'Yes', Cancel: 'No' },
            confirmButtonClass: 'md-btn-danger'
        });
    }
    render() {
        return (<div className={this.props.active ? '' : 'hide'}>
        <SettingItem_1.default title={'Elasticsearch - Beta'} subtitle={'Enable the Elasticsearch engine'} component={<EnableSwitch_1.default stateName={'elasticSearchEnabled'} label={'Enable'} checked={this.getSetting('elasticSearchEnabled')} onChange={e => this.onEnableChanged(e)}/>}/>
        <SettingItem_1.default title={'Connection Status'} subtitle={'Current connection status to the Elasticsearch server.'} component={<h4 className={`right mr-15 mt-15 ${this.esStatusClass}`}>{this.esStatus}</h4>}/>
        <SettingItem_1.default title={'Indexed Documents'} subtitle={'Current count of indexed documents.'} component={<h4 className={'right mr-15 mt-15'}>{this.indexCount}</h4>}/>
        <SettingItem_1.default title={'Index Status'} subtitle={'Current status of the index. if the status is not green, the index may need rebuilding.'} extraClass={this.inSyncClass} component={<h4 className={'right mr-15 mt-15'}>{this.inSyncText}</h4>}/>
        <SettingItem_1.default title={'Elasticsearch Server Configuration'} tooltip={'Changing server settings will require a rebuild of the index and server restart.'} subtitle={'The connection settings to the Elasticsearch server.'}>
          <form onSubmit={e => this.onFormSubmit(e)}>
            <div className='uk-margin-medium-bottom'>
              <label>Server</label>
              <input type='text' className={'md-input md-input-width-medium'} value={this.state.host} disabled={!this.getSetting('elasticSearchEnabled')} onChange={e => this.onInputChanged(e, 'host')}/>
            </div>
            <div className='uk-margin-medium-bottom'>
              <label>Port</label>
              <input type='text' className={'md-input md-input-width-medium'} value={this.state.port} disabled={!this.getSetting('elasticSearchEnabled')} onChange={e => this.onInputChanged(e, 'port')}/>
            </div>
            <div className='uk-clearfix'>
              <Button_1.default text={'Apply'} type={'submit'} flat={true} waves={true} disabled={!this.getSetting('elasticSearchEnabled')} style={'success'} extraClass={'uk-float-right'}/>
            </div>
          </form>
        </SettingItem_1.default>
        <SettingItem_1.default title={'Rebuild Index'} subtitle={'Wipe index and rebuild'} tooltip={'Rebuilding the index should only occur if the index is out of sync with the database, or has not been initialized. Rebuilding will take some time.'} component={<Button_1.default text={'Rebuild'} flat={false} waves={true} style={'primary'} extraClass={'right mt-8 mr-5'} disabled={this.disableRebuild} onClick={this.rebuildIndex}/>}/>
      </div>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ElasticsearchSettingsContainer.prototype, "esStatus", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ElasticsearchSettingsContainer.prototype, "esStatusClass", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ElasticsearchSettingsContainer.prototype, "indexCount", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ElasticsearchSettingsContainer.prototype, "inSyncText", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ElasticsearchSettingsContainer.prototype, "inSyncClass", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ElasticsearchSettingsContainer.prototype, "disableRebuild", void 0);
ElasticsearchSettingsContainer = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], ElasticsearchSettingsContainer);
ElasticsearchSettingsContainer.propTypes = {
    active: prop_types_1.default.bool.isRequired,
    settings: prop_types_1.default.object.isRequired,
    updateSetting: prop_types_1.default.func.isRequired,
    updateMultipleSettings: prop_types_1.default.func.isRequired
};
const mapStateToProps = state => ({
    settings: state.settings.settings
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { updateSetting: settings_1.updateSetting, updateMultipleSettings: settings_1.updateMultipleSettings })(ElasticsearchSettingsContainer);
