"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importStar(require("react"));
const react_router_dom_1 = require("react-router-dom");
const SessionContext_1 = __importDefault(require("./SessionContext"));
const Login_1 = __importDefault(require("containers/Login"));
const forgotPassword_1 = __importDefault(require("containers/Login/forgotPassword"));
const mfaVerify_1 = __importDefault(require("containers/Login/mfaVerify"));
const LogoutContainer = (0, react_1.lazy)(() => Promise.resolve().then(() => __importStar(require(/* webpackChunkName: "auth" */ 'containers/Logout'))));
const ProfileContainer = (0, react_1.lazy)(() => Promise.resolve().then(() => __importStar(require(/* webpackChunkName:"profile" */ 'containers/Profile'))));
const DashboardContainer = (0, react_1.lazy)(() => Promise.resolve().then(() => __importStar(require(/* webpackChunkName: "dashboard" */ 'containers/Dashboard'))));
const TC_Lazy = (0, react_1.lazy)(() => Promise.resolve().then(() => __importStar(require(/* webpackChunkName: "tickets" */ 'containers/Tickets/TicketsContainer'))));
const SingleTicketContainer = (0, react_1.lazy)(() => Promise.resolve().then(() => __importStar(require(/*webpackChunkName: "tickets" */ 'containers/Tickets/SingleTicketContainer'))));
const MessagesContainer = (0, react_1.lazy)(() => Promise.resolve().then(() => __importStar(require(/* webpackChunkName:  "conversations" */ 'containers/Messages'))));
const AccountsContainer = (0, react_1.lazy)(() => Promise.resolve().then(() => __importStar(require(/* webpackChunkName: "accounts" */ 'containers/Accounts'))));
const GroupsContainer = (0, react_1.lazy)(() => Promise.resolve().then(() => __importStar(require(/* webpackChunkName: "groups" */ 'containers/Groups'))));
const TeamsContainer = (0, react_1.lazy)(() => Promise.resolve().then(() => __importStar(require(/* webpackChunkName:  "teams" */ 'containers/Teams'))));
const DepartmentsContainer = (0, react_1.lazy)(() => Promise.resolve().then(() => __importStar(require(/* webpackChunkName: "departments" */ 'containers/Departments'))));
const NoticesContainer = (0, react_1.lazy)(() => Promise.resolve().then(() => __importStar(require(/* webpackChunkName: "notices" */ 'containers/Notice/NoticeContainer'))));
const SettingsLazy = (0, react_1.lazy)(() => Promise.resolve().then(() => __importStar(require(/* webpackChunkName: "settings" */ 'containers/Settings/SettingsContainer'))));
const AboutContainer = (0, react_1.lazy)(() => Promise.resolve().then(() => __importStar(require(/* webpackChunkName: "about" */ 'containers/About'))));
const TC_WithParams = props => {
    const params = (0, react_router_dom_1.useParams)();
    return <TC_Lazy page={params.page} {...props}/>;
};
const SingleTicket = props => {
    const params = (0, react_router_dom_1.useParams)();
    return <SingleTicketContainer ticketUid={params.uid} {...props}/>;
};
const MessagesWithParams = props => {
    const params = (0, react_router_dom_1.useParams)();
    return <MessagesContainer initialConversation={params.convo} {...props}/>;
};
const AccountsWithParams = props => {
    const params = (0, react_router_dom_1.useParams)();
    return <AccountsContainer view={params.view} {...props}/>;
};
const GroupsWithParams = props => {
    const params = (0, react_router_dom_1.useParams)();
    return <GroupsContainer {...props}/>;
};
const BaseRouter = ({ user, setSession }) => {
    // console.log('User: ', user)
    const location = (0, react_router_dom_1.useLocation)();
    if (!user) {
        return (<react_router_dom_1.Routes>
        <react_router_dom_1.Route path='/' element={<Login_1.default />}/>
        <react_router_dom_1.Route path={'logout'} element={<LogoutContainer setSession={setSession}/>} exact/>
        <react_router_dom_1.Route path={'forgotpassword'} element={<forgotPassword_1.default />} exact/>
        <react_router_dom_1.Route path={'mfa'} element={<mfaVerify_1.default setSession={setSession}/>} exact/>
        <react_router_dom_1.Route path='*' element={<react_router_dom_1.Navigate to={'/'} exact/>}/>
      </react_router_dom_1.Routes>);
    }
    else {
        return (<react_router_dom_1.Routes>
        <react_router_dom_1.Route path={'/'} element={<react_router_dom_1.Navigate to={'/dashboard'} exact/>}/>
        <react_router_dom_1.Route path={'/mfa'} element={<react_router_dom_1.Navigate to={'/dashboard'} exact/>}/>
        <react_router_dom_1.Route path={'logout'} element={<LogoutContainer setSession={setSession}/>} exact/>
        <react_router_dom_1.Route path={'profile'} element={<ProfileContainer setSession={setSession}/>} exact/>
        <react_router_dom_1.Route path={'dashboard'} element={<DashboardContainer />} exact/>

        {/* TICKETS */}
        <react_router_dom_1.Route path={'tickets'} element={<TC_Lazy key={0} sessionUser={user}/>} exact/>
        <react_router_dom_1.Route path={'tickets/active'} element={<TC_Lazy key={1} view='active' sessionUser={user}/>} exact/>
        <react_router_dom_1.Route path={'tickets/assigned'} element={<TC_Lazy key={2} view='assigned' sessionUser={user}/>} exact/>
        <react_router_dom_1.Route path={'tickets/new'} element={<TC_Lazy key={3} view='new' sessionUser={user}/>} exact/>
        <react_router_dom_1.Route path={'tickets/pending'} element={<TC_Lazy key={4} view='pending' sessionUser={user}/>} exact/>
        <react_router_dom_1.Route path={'tickets/open'} element={<TC_Lazy key={5} view='open' sessionUser={user}/>} exact/>
        <react_router_dom_1.Route path={'tickets/closed'} element={<TC_Lazy key={6} view='closed' sessionUser={user}/>} exact/>
        <react_router_dom_1.Route path={'tickets/closed/page/:page'} element={<TC_WithParams key={6} view='closed' sessionUser={user}/>} exact/>
        <react_router_dom_1.Route path={'tickets/:uid'} element={<SingleTicket sessionUser={user}/>} exact/>

        {/* Conversations */}
        <react_router_dom_1.Route path={'messages'} element={<MessagesContainer key={0} sessionUser={user}/>} exact/>
        <react_router_dom_1.Route path={'messages/:convo'} element={<MessagesWithParams key={location.key} sessionUser={user}/>} exact/>

        {/* Accounts*/}
        <react_router_dom_1.Route path={'accounts'} element={<AccountsContainer key={0} sessionUser={user}/>} exact/>
        <react_router_dom_1.Route path={'accounts/:view'} element={<AccountsWithParams key={location.key} sessionUser={user}/>} exact/>

        {/* Groups */}
        <react_router_dom_1.Route path={'groups'} element={<GroupsContainer key={0} sessionUser={user}/>} exact/>

        {/* Teams */}
        <react_router_dom_1.Route path={'teams'} element={<TeamsContainer key={location.key} sessionUser={user}/>} exact/>

        {/* Departments */}
        <react_router_dom_1.Route path={'departments'} element={<DepartmentsContainer key={location.key} sessionUser={user}/>} exact/>

        {/* Notices*/}
        <react_router_dom_1.Route path={'notices'} element={<NoticesContainer key={location.key} sessionUser={user}/>} exact/>

        {/*Settings*/}
        <react_router_dom_1.Route path={'settings'} element={<SettingsLazy />}/>
        <react_router_dom_1.Route path={'settings/general'} element={<SettingsLazy key={0}/>}/>
        <react_router_dom_1.Route path={'settings/accounts'} element={<SettingsLazy key={1}/>}/>
        <react_router_dom_1.Route path={'settings/appearance'} element={<SettingsLazy key={2}/>}/>
        <react_router_dom_1.Route path={'settings/permissions'} element={<SettingsLazy key={3}/>}/>
        <react_router_dom_1.Route path={'settings/tickets'} element={<SettingsLazy key={4}/>}/>
        <react_router_dom_1.Route path={'settings/mailer'} element={<SettingsLazy key={5}/>}/>
        <react_router_dom_1.Route path={'settings/elasticsearch'} element={<SettingsLazy key={6}/>}/>
        <react_router_dom_1.Route path={'settings/backup'} element={<SettingsLazy key={7}/>}/>
        <react_router_dom_1.Route path={'settings/server'} element={<SettingsLazy key={8}/>}/>
        <react_router_dom_1.Route path={'settings/legal'} element={<SettingsLazy key={9}/>}/>

        <react_router_dom_1.Route path={'about'} element={<AboutContainer />}/>

        <react_router_dom_1.Route path={'*'} element={<NotFound />}/>
      </react_router_dom_1.Routes>);
    }
};
const NotFound = () => (<react_1.Fragment>
    <section style={{
        width: '100%',
        height: 'calc(100vh - 50px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <h1 className={'uk-text-muted'} style={{ fontSize: 128, lineHeight: '128px' }}>
          404
        </h1>
        <div style={{ flex: '0 0 1 auto auto' }}>
          Page not found. Return <react_router_dom_1.Link to={`/`}>Home</react_router_dom_1.Link>
        </div>
      </div>
    </section>
  </react_1.Fragment>);
function RoutesMain() {
    return (<SessionContext_1.default.Consumer>
      {({ session: { user }, setSession }) => <BaseRouter user={user} setSession={setSession}/>}
    </SessionContext_1.default.Consumer>);
}
exports.default = RoutesMain;
