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
const react_redux_1 = require("react-redux");
const prop_types_1 = __importDefault(require("prop-types"));
const SidebarItem_1 = __importDefault(require("components/Nav/SidebarItem"));
const NavSeparator_1 = __importDefault(require("components/Nav/NavSeparator"));
const Submenu_1 = __importDefault(require("components/Nav/Submenu"));
const SubmenuItem_1 = __importDefault(require("components/Nav/SubmenuItem"));
const nav_1 = require("actions/nav");
const helpers_1 = __importDefault(require("lib/helpers"));
class Sidebar extends react_1.default.Component {
    constructor(props) {
        super(props);
    }
    componentDidMount() { }
    componentDidUpdate() {
        helpers_1.default.UI.initSidebar();
        helpers_1.default.UI.bindExpand();
    }
    renderPlugins() {
        const { plugins, sessionUser, activeItem, activeSubItem } = this.state;
        return (<SidebarItem_1.default text='Plugins' icon='extension' href='/plugins' class='navPlugins tether-plugins' hasSubmenu={plugins && plugins.length > 0} subMenuTarget='plugins' active={activeItem === 'plugins'}>
        {plugins && plugins.length > 0 && (<Submenu_1.default id='plugins' subMenuOpen={activeItem === 'plugins'}>
            {plugins.map(function (item) {
                    const perms = item.permissions.split(' ');
                    if (perms.indexOf(sessionUser.role) === -1)
                        return;
                    return (<SubmenuItem_1.default key={item.name} text={item.menu.main.name} icon={item.menu.main.icon} href={item.menu.main.link} active={activeSubItem === item.name}/>);
                })}
          </Submenu_1.default>)}
      </SidebarItem_1.default>);
    }
    render() {
        const { activeItem, activeSubItem, sessionUser } = this.props;
        return (<div className={'sidebar nopadding'} style={{ overflowX: 'hidden', top: this.props.notice ? '95px' : '65px' }} data-scroll-opacitymax='0.1'>
        <div id={'side-nav-container'} style={{ minHeight: 'calc(100% - 50px)' }}>
          <ul className='side-nav'>
            {sessionUser && helpers_1.default.canUser('agent:*', true) && (<SidebarItem_1.default text='Dashboard' icon='dashboard' href='/dashboard' class='navHome' active={activeItem === 'dashboard'}/>)}
            {sessionUser && helpers_1.default.canUser('tickets:view') && (<SidebarItem_1.default text='Tickets' icon='assignment' href='/tickets' class='navTickets no-ajaxy' hasSubmenu={true} subMenuTarget='tickets' active={activeItem === 'tickets'}>
                <Submenu_1.default id='tickets'>
                  <SubmenuItem_1.default text='Active' icon='timer' href='/tickets/active' active={activeSubItem === 'tickets-active'}/>
                  <SubmenuItem_1.default text='Assigned' icon='assignment_ind' href='/tickets/assigned' active={activeSubItem === 'tickets-assigned'}/>
                  <SubmenuItem_1.default text='Unassigned' icon='person_add_disabled' href='/tickets/unassigned' active={activeSubItem === 'tickets-unassigned'}/>
                  <NavSeparator_1.default />
                  <SubmenuItem_1.default text='New' icon='&#xE24D;' href='/tickets/new' active={activeSubItem === 'tickets-new'}/>
                  <SubmenuItem_1.default text='Pending' icon='&#xE629;' href='/tickets/pending' active={activeSubItem === 'tickets-pending'}/>
                  <SubmenuItem_1.default text='Open' icon='&#xE2C8;' href='/tickets/open' active={activeSubItem === 'tickets-open'}/>
                  <SubmenuItem_1.default text='Closed' icon='&#xE2C7;' href='/tickets/closed' active={activeSubItem === 'tickets-closed'}/>
                </Submenu_1.default>
              </SidebarItem_1.default>)}
            <SidebarItem_1.default text='Messages' icon='chat' href='/messages' class='navMessages' active={activeItem === 'messages'}/>
            {sessionUser && helpers_1.default.canUser('accounts:view') && (<SidebarItem_1.default text='Accounts' icon='&#xE7FD;' href='/accounts' class='navAccounts' active={activeItem === 'accounts'} subMenuTarget='accounts' hasSubmenu={sessionUser && helpers_1.default.canUser('agent:*', true)}>
                {sessionUser && helpers_1.default.canUser('agent:*', true) && (<Submenu_1.default id='accounts'>
                    <SubmenuItem_1.default href={'/accounts/customers'} text={'Customers'} icon={'account_box'} active={activeSubItem === 'accounts-customers'}/>
                    {sessionUser && helpers_1.default.canUser('agent:*', true) && (<SubmenuItem_1.default href={'/accounts/agents'} text={'Agents'} icon={'account_circle'} active={activeSubItem === 'accounts-agents'}/>)}
                    {sessionUser && helpers_1.default.canUser('admin:*') && (<SubmenuItem_1.default href={'/accounts/admins'} text={'Admins'} icon={'how_to_reg'} active={activeSubItem === 'accounts-admins'}/>)}
                  </Submenu_1.default>)}
              </SidebarItem_1.default>)}
            {sessionUser && helpers_1.default.canUser('groups:view') && (<SidebarItem_1.default text='Customer Groups' icon='supervisor_account' href='/groups' class='navGroups' active={activeItem === 'groups'}/>)}
            {sessionUser && helpers_1.default.canUser('teams:view') && (<SidebarItem_1.default text='Teams' icon='wc' href='/teams' class='navTeams' active={activeItem === 'teams'}/>)}
            {sessionUser && helpers_1.default.canUser('departments:view') && (<SidebarItem_1.default text='Departments' icon='domain' href='/departments' class='navTeams' active={activeItem === 'departments'}/>)}
            {sessionUser && helpers_1.default.canUser('reports:view') && (<SidebarItem_1.default text='Reports' icon='assessment' href='/reports/generate' class='navReports no-ajaxy' hasSubmenu={true} subMenuTarget='reports' active={activeItem === 'reports'}>
                <Submenu_1.default id='reports'>
                  <SubmenuItem_1.default text='Generate' icon='timeline' href='/reports/generate' active={activeSubItem === 'reports-generate'}/>
                  {/*<NavSeparator />*/}
                  {/*<SubmenuItem*/}
                  {/*  text='Group Breakdown'*/}
                  {/*  icon='supervisor_account'*/}
                  {/*  href='/reports/breakdown/group'*/}
                  {/*  active={activeSubItem === 'reports-breakdown-group'}*/}
                  {/*/>*/}
                  {/*<SubmenuItem*/}
                  {/*  text='User Breakdown'*/}
                  {/*  icon='perm_identity'*/}
                  {/*  href='/reports/breakdown/user'*/}
                  {/*  active={activeSubItem === 'reports-breakdown-user'}*/}
                  {/*/>*/}
                </Submenu_1.default>
              </SidebarItem_1.default>)}

            {/*{this.renderPlugins()}*/}

            {sessionUser && helpers_1.default.canUser('notices:view') && (<SidebarItem_1.default text='Notices' icon='campaign' href='/notices' class='navNotices' active={activeItem === 'notices'}/>)}

            {sessionUser && helpers_1.default.canUser('settings:edit') && (<SidebarItem_1.default text='Settings' icon='settings' href='/settings/general' class='navSettings no-ajaxy' hasSubmenu={true} subMenuTarget='settings' active={activeItem === 'settings'}>
                <Submenu_1.default id='settings'>
                  <SubmenuItem_1.default text='General' icon='tune' href='/settings' active={activeSubItem === 'settings-general'}/>
                  <SubmenuItem_1.default text='Accounts' icon='tune' href='/settings/accounts' active={activeSubItem === 'settings-accounts'}/>
                  <SubmenuItem_1.default text='Appearance' icon='style' href='/settings/appearance' active={activeSubItem === 'settings-appearance'}/>
                  <SubmenuItem_1.default text='Tickets' icon='assignment' href='/settings/tickets' active={activeSubItem === 'settings-tickets'}/>
                  <SubmenuItem_1.default text='Permissions' icon='security' href='/settings/permissions' active={activeSubItem === 'settings-permissions'}/>
                  <SubmenuItem_1.default text='Mailer' icon='email' href='/settings/mailer' active={activeSubItem === 'settings-mailer'}/>
                  <SubmenuItem_1.default href={'/settings/elasticsearch'} text={'Elasticsearch'} icon={'search'} active={activeSubItem === 'settings-elasticsearch'}/>
                  <SubmenuItem_1.default text='Backup/Restore' icon='archive' href='/settings/backup' active={activeSubItem === 'settings-backup'}/>
                  <SubmenuItem_1.default text='Server' icon='dns' href='/settings/server' active={activeSubItem === 'settings-server'}/>
                  <SubmenuItem_1.default text='Legal' icon='gavel' href='/settings/legal' active={activeSubItem === 'settings-legal'}/>
                  {sessionUser && helpers_1.default.canUser('settings:logs') && (<SubmenuItem_1.default text='Logs' icon='remove_from_queue' href='/settings/logs' hasSeperator={true} active={activeSubItem === 'settings-logs'}/>)}
                </Submenu_1.default>
              </SidebarItem_1.default>)}
            <NavSeparator_1.default />
            <SidebarItem_1.default href='/about' icon='help' text='About' active={activeItem === 'about'}/>
            {/*<SidebarItem href={'https://www.trudesk.io'} icon={'cloud'} text={'Cloud'} target={'_blank'} />*/}
          </ul>
        </div>
        <div className='side-nav-bottom-panel'>
          <a id='expand-menu' className='no-ajaxy' href='#'>
            <i className='material-icons'>menu</i>Collapse Menu
          </a>
        </div>
      </div>);
    }
}
Sidebar.propTypes = {
    updateNavChange: prop_types_1.default.func.isRequired,
    activeItem: prop_types_1.default.string.isRequired,
    activeSubItem: prop_types_1.default.string.isRequired,
    sessionUser: prop_types_1.default.object,
    plugins: prop_types_1.default.array,
    notice: prop_types_1.default.object
};
const mapStateToProps = state => ({
    activeItem: state.sidebar.activeItem,
    activeSubItem: state.sidebar.activeSubItem,
    sessionUser: state.shared.sessionUser,
    notice: state.shared.notice
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { updateNavChange: nav_1.updateNavChange })(Sidebar);
