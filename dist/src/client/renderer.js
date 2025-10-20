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
const react_redux_1 = require("react-redux");
const react_dom_1 = __importDefault(require("react-dom"));
const react_1 = __importDefault(require("react"));
const Dashboard_1 = __importDefault(require("containers/Dashboard"));
const TicketsContainer_1 = __importDefault(require("containers/Tickets/TicketsContainer"));
const SingleTicketContainer_1 = __importDefault(require("containers/Tickets/SingleTicketContainer"));
const SettingsContainer_1 = __importDefault(require("containers/Settings/SettingsContainer"));
const Accounts_1 = __importDefault(require("containers/Accounts"));
const AccountsImport_1 = __importDefault(require("containers/Accounts/AccountsImport"));
const Groups_1 = __importDefault(require("containers/Groups"));
const Teams_1 = __importDefault(require("containers/Teams"));
const Departments_1 = __importDefault(require("containers/Departments"));
const NoticeContainer_1 = __importDefault(require("containers/Notice/NoticeContainer"));
const Profile_1 = __importDefault(require("containers/Profile"));
const Messages_1 = __importDefault(require("containers/Messages"));
const Reports_1 = __importDefault(require("containers/Reports"));
const About_1 = __importDefault(require("containers/About"));
function default_1(store) {
    if (document.getElementById('dashboard-container')) {
        const DashboardContainerWithProvider = (<react_redux_1.Provider store={store}>
        <Dashboard_1.default />
      </react_redux_1.Provider>);
        react_dom_1.default.render(DashboardContainerWithProvider, document.getElementById('dashboard-container'));
    }
    if (document.getElementById('tickets-container')) {
        const view = document.getElementById('tickets-container').getAttribute('data-view');
        const page = document.getElementById('tickets-container').getAttribute('data-page');
        let filter = document.getElementById('tickets-container').getAttribute('data-filter');
        filter = filter ? JSON.parse(filter) : {};
        const TicketsContainerWithProvider = (<react_redux_1.Provider store={store}>
        <TicketsContainer_1.default view={view} page={page} filter={filter}/>
      </react_redux_1.Provider>);
        react_dom_1.default.render(TicketsContainerWithProvider, document.getElementById('tickets-container'));
    }
    if (document.getElementById('single-ticket-container')) {
        const ticketId = document.getElementById('single-ticket-container').getAttribute('data-ticket-id');
        const ticketUid = document.getElementById('single-ticket-container').getAttribute('data-ticket-uid');
        const SingleTicketContainerWithProvider = (<react_redux_1.Provider store={store}>
        <SingleTicketContainer_1.default ticketId={ticketId} ticketUid={ticketUid}/>
      </react_redux_1.Provider>);
        react_dom_1.default.render(SingleTicketContainerWithProvider, document.getElementById('single-ticket-container'));
    }
    if (document.getElementById('profile-container')) {
        const ProfileContainerWithProvider = (<react_redux_1.Provider store={store}>
        <Profile_1.default />
      </react_redux_1.Provider>);
        react_dom_1.default.render(ProfileContainerWithProvider, document.getElementById('profile-container'));
    }
    if (document.getElementById('accounts-container')) {
        const title = document.getElementById('accounts-container').getAttribute('data-title');
        const view = document.getElementById('accounts-container').getAttribute('data-view');
        const AccountsContainerWithProvider = (<react_redux_1.Provider store={store}>
        <Accounts_1.default title={title} view={view}/>
      </react_redux_1.Provider>);
        react_dom_1.default.render(AccountsContainerWithProvider, document.getElementById('accounts-container'));
    }
    if (document.getElementById('accounts-import-container')) {
        const AccountsImportContainerWithProvider = (<react_redux_1.Provider store={store}>
        <AccountsImport_1.default />
      </react_redux_1.Provider>);
        react_dom_1.default.render(AccountsImportContainerWithProvider, document.getElementById('accounts-import-container'));
    }
    if (document.getElementById('groups-container')) {
        const GroupsContainerWithProvider = (<react_redux_1.Provider store={store}>
        <Groups_1.default />
      </react_redux_1.Provider>);
        react_dom_1.default.render(GroupsContainerWithProvider, document.getElementById('groups-container'));
    }
    if (document.getElementById('teams-container')) {
        const TeamsContainerWithProvider = (<react_redux_1.Provider store={store}>
        <Teams_1.default />
      </react_redux_1.Provider>);
        react_dom_1.default.render(TeamsContainerWithProvider, document.getElementById('teams-container'));
    }
    if (document.getElementById('departments-container')) {
        const TeamsContainerWithProvider = (<react_redux_1.Provider store={store}>
        <Departments_1.default />
      </react_redux_1.Provider>);
        react_dom_1.default.render(TeamsContainerWithProvider, document.getElementById('departments-container'));
    }
    if (document.getElementById('messages-container')) {
        const conversation = document.getElementById('messages-container').getAttribute('data-conversation-id');
        const showNewConversation = document.getElementById('messages-container').getAttribute('data-show-new-convo');
        const MessagesContainterWithProvider = (<react_redux_1.Provider store={store}>
        <Messages_1.default initialConversation={conversation} showNewConvo={showNewConversation}/>
      </react_redux_1.Provider>);
        react_dom_1.default.render(MessagesContainterWithProvider, document.getElementById('messages-container'));
    }
    if (document.getElementById('notices-container')) {
        const NoticeContainerWithProvider = (<react_redux_1.Provider store={store}>
        <NoticeContainer_1.default />
      </react_redux_1.Provider>);
        react_dom_1.default.render(NoticeContainerWithProvider, document.getElementById('notices-container'));
    }
    if (document.getElementById('reports-container')) {
        const ReportsContainerWithProvider = (<react_redux_1.Provider store={store}>
        <Reports_1.default />
      </react_redux_1.Provider>);
        react_dom_1.default.render(ReportsContainerWithProvider, document.getElementById('reports-container'));
    }
    if (document.getElementById('settings-container')) {
        const SettingsContainerWithProvider = (<react_redux_1.Provider store={store}>
        <SettingsContainer_1.default />
      </react_redux_1.Provider>);
        react_dom_1.default.render(SettingsContainerWithProvider, document.getElementById('settings-container'));
    }
    if (document.getElementById('about-container')) {
        const AboutContainerWithProvider = (<react_redux_1.Provider store={store}>
        <About_1.default />
      </react_redux_1.Provider>);
        react_dom_1.default.render(AboutContainerWithProvider, document.getElementById('about-container'));
    }
}
exports.default = default_1;
