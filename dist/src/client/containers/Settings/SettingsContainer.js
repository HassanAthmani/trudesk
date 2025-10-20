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
 *  Updated:    2/6/19 6:21 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const settings_1 = require("actions/settings");
const Menu_1 = __importDefault(require("components/Settings/Menu"));
const MenuItem_1 = __importDefault(require("components/Settings/MenuItem"));
const General_1 = __importDefault(require("./General"));
const Accounts_1 = __importDefault(require("./Accounts"));
const Appearance_1 = __importDefault(require("./Appearance"));
const Permissions_1 = __importDefault(require("./Permissions"));
const Tickets_1 = __importDefault(require("./Tickets"));
const Mailer_1 = __importDefault(require("./Mailer"));
const Elasticsearch_1 = __importDefault(require("./Elasticsearch"));
// import TPSSettingsContainer from './TPS'
const BackupRestore_1 = __importDefault(require("./BackupRestore"));
const Server_1 = __importDefault(require("./Server"));
const Legal_1 = __importDefault(require("containers/Settings/Legal"));
const helpers_1 = __importDefault(require("lib/helpers"));
const lib_history_1 = __importDefault(require("lib/lib-history"));
const react_helmet_async_1 = require("react-helmet-async");
const TitleContext_1 = __importDefault(require("app/TitleContext"));
class SettingsContainer extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.state = {
            title: 'Settings',
            activeCategory: 'settings-general'
        };
    }
    componentDidMount() {
        const location = window.location.pathname.replace(/^(\/settings(\/?))/, '');
        if (location) {
            this.setState({
                activeCategory: 'settings-' + location
            });
        }
        this.props.fetchSettings();
        helpers_1.default.resizeAll();
    }
    onMenuItemClick(e, category) {
        if (this.state.activeCategory === 'settings-' + category)
            return;
        // history.push('/settings/' + category)
        this.setState({
            activeCategory: 'settings-' + category
        }, () => {
            if (this.page)
                this.page.scrollTop = 0;
        });
    }
    render() {
        return (<div className='uk-grid uk-grid-collapse'>
        <TitleContext_1.default.Consumer>
          {({ title }) => (<react_helmet_async_1.Helmet>
              <title>{title} Settings</title>
            </react_helmet_async_1.Helmet>)}
        </TitleContext_1.default.Consumer>
        <div className='uk-width-1-6 uk-width-xLarge-1-10 message-list full-height' data-offset='68'>
          <div className='page-title noshadow nopadding-right' style={{ borderTop: 'none', borderBottom: 'none', height: '68px', paddingLeft: '20px' }}>
            <div style={{ position: 'relative' }}>
              <p style={{ fontSize: '24px' }}>{this.state.title}</p>
            </div>
          </div>
          <div className='page-content-left noborder full-height'>
            <Menu_1.default>
              <MenuItem_1.default title='General' active={this.state.activeCategory === 'settings-general'} onClick={e => {
                this.onMenuItemClick(e, 'general');
            }}/>
              <MenuItem_1.default title='Accounts' active={this.state.activeCategory === 'settings-accounts'} onClick={e => {
                this.onMenuItemClick(e, 'accounts');
            }}/>
              <MenuItem_1.default title='Appearance' active={this.state.activeCategory === 'settings-appearance'} onClick={e => {
                this.onMenuItemClick(e, 'appearance');
            }}/>
              <MenuItem_1.default title='Permissions' active={this.state.activeCategory === 'settings-permissions'} onClick={e => {
                this.onMenuItemClick(e, 'permissions');
            }}/>
              <MenuItem_1.default title='Tickets' active={this.state.activeCategory === 'settings-tickets'} onClick={e => {
                this.onMenuItemClick(e, 'tickets');
            }}/>
              <MenuItem_1.default title='Mailer' active={this.state.activeCategory === 'settings-mailer'} onClick={e => {
                this.onMenuItemClick(e, 'mailer');
            }}/>
              <MenuItem_1.default title={'Elasticsearch'} active={this.state.activeCategory === 'settings-elasticsearch'} onClick={e => {
                this.onMenuItemClick(e, 'elasticsearch');
            }}/>
              <MenuItem_1.default title='Backup/Restore' active={this.state.activeCategory === 'settings-backup'} onClick={e => {
                this.onMenuItemClick(e, 'backup');
            }}/>
              <MenuItem_1.default title='Server' active={this.state.activeCategory === 'settings-server'} onClick={e => {
                this.onMenuItemClick(e, 'server');
            }}/>
              <MenuItem_1.default title='Legal' active={this.state.activeCategory === 'settings-legal'} onClick={e => {
                this.onMenuItemClick(e, 'legal');
            }}/>
            </Menu_1.default>
          </div>
        </div>
        <div className='uk-width-5-6 uk-width-xLarge-9-10'>
          <div className='page-title-right noshadow page-title-border-bottom' style={{ borderTop: 'none', height: '69px' }}/>
          <div className='page-wrapper full-height scrollable no-overflow-x' ref={i => (this.page = i)}>
            <div className='settings-wrap'>
              <General_1.default active={this.state.activeCategory === 'settings-general'}/>
              <Accounts_1.default active={this.state.activeCategory === 'settings-accounts'}/>
              <Appearance_1.default active={this.state.activeCategory === 'settings-appearance'}/>
              <Permissions_1.default active={this.state.activeCategory === 'settings-permissions'}/>
              <Tickets_1.default active={this.state.activeCategory === 'settings-tickets'}/>
              <Mailer_1.default active={this.state.activeCategory === 'settings-mailer'}/>
              <Elasticsearch_1.default active={this.state.activeCategory === 'settings-elasticsearch'}/>
              <BackupRestore_1.default active={this.state.activeCategory === 'settings-backup'}/>
              <Server_1.default active={this.state.activeCategory === 'settings-server'}/>
              <Legal_1.default active={this.state.activeCategory === 'settings-legal'}/>
            </div>
          </div>
        </div>
      </div>);
    }
}
SettingsContainer.propTypes = {
    fetchSettings: prop_types_1.default.func.isRequired,
    sidebar: prop_types_1.default.object.isRequired
};
const mapStateToProps = state => ({
    sidebar: state.sidebar
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { fetchSettings: settings_1.fetchSettings })(SettingsContainer);
