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
 *  Updated:    2/10/19 12:41 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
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
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var TopbarContainer_1;
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importStar(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
const lodash_1 = require("lodash");
const common_1 = require("actions/common");
const Avatar_1 = __importDefault(require("components/Avatar/Avatar"));
const PDropdownTrigger_1 = __importDefault(require("components/PDropdown/PDropdownTrigger"));
const OffCanvasTrigger_1 = __importDefault(require("components/OffCanvas/OffCanvasTrigger"));
const NoticeBanner_1 = __importDefault(require("components/NoticeBanner"));
const notificationsDropdown_1 = __importDefault(require("./notificationsDropdown"));
const profileDropdown_1 = __importDefault(require("containers/Topbar/profileDropdown"));
const conversationsDropdown_1 = __importDefault(require("containers/Topbar/conversationsDropdown"));
const onlineUserList_1 = __importDefault(require("containers/Topbar/onlineUserList"));
const defaultLogoLight_png_1 = __importDefault(require("../../../../public/img/defaultLogoLight.png"));
const defaultLogoDark_png_1 = __importDefault(require("../../../../public/img/defaultLogoDark.png"));
const helpers_1 = __importDefault(require("lib/helpers"));
const jscookie_1 = __importDefault(require("jscookie"));
const socketEventConsts_1 = require("serverSocket/socketEventConsts");
const jquery_1 = __importDefault(require("jquery"));
const react_helmet_async_1 = require("react-helmet-async");
let TopbarContainer = TopbarContainer_1 = class TopbarContainer extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.conversationsDropdownPartial = (0, react_1.createRef)();
        this.notificationsDropdownPartial = (0, react_1.createRef)();
        this.profileDropdownPartial = (0, react_1.createRef)();
        this.notificationCount = 0;
        this.activeUserCount = 0;
        this.showInfoBanner = true;
        (0, mobx_1.makeObservable)(this);
        this.onSocketUpdateNotifications = this.onSocketUpdateNotifications.bind(this);
        this.onSocketUpdateUsers = this.onSocketUpdateUsers.bind(this);
        this.onSocketShowNotice = this.onSocketShowNotice.bind(this);
        this.onSocketClearNotice = this.onSocketClearNotice.bind(this);
    }
    static onConversationsClicked(e) {
        e.preventDefault();
    }
    componentDidMount() {
        this.props.fetchViewData().then(() => {
            if (this.props.viewdata.get('notice'))
                this.showNotice(this.props.viewdata.get('notice').toJS(), this.props.viewdata.get('noticeCookieName'));
            jquery_1.default.event.trigger('trudesk:ready', window);
        });
        this.props.socket.on(socketEventConsts_1.NOTIFICATIONS_UPDATE, this.onSocketUpdateNotifications);
        this.props.socket.on(socketEventConsts_1.USERS_UPDATE, this.onSocketUpdateUsers);
        this.props.socket.on(socketEventConsts_1.NOTICE_UI_SHOW, this.onSocketShowNotice);
        this.props.socket.on(socketEventConsts_1.NOTICE_UI_CLEAR, this.onSocketClearNotice);
        // Call for an update on Mount
        this.props.socket.emit(socketEventConsts_1.NOTIFICATIONS_UPDATE);
        this.props.socket.emit(socketEventConsts_1.USERS_UPDATE);
        // this.shouldShowBanner()
    }
    componentWillUnmount() {
        this.props.socket.off(socketEventConsts_1.NOTIFICATIONS_UPDATE, this.onSocketUpdateNotifications);
        this.props.socket.off(socketEventConsts_1.USERS_UPDATE, this.onSocketUpdateUsers);
        this.props.socket.off(socketEventConsts_1.NOTICE_UI_SHOW, this.onSocketShowNotice);
        this.props.socket.off(socketEventConsts_1.NOTICE_UI_CLEAR, this.onSocketClearNotice);
    }
    shouldShowBanner() {
        const hasSeen = jscookie_1.default.get('trudesk_info_banner_closed') === 'true';
        if (hasSeen)
            this.showInfoBanner = false;
    }
    closeInfo() {
        jscookie_1.default.set('trudesk_info_banner_closed', 'true');
        this.showInfoBanner = false;
    }
    showNotice(notice, cookieName) {
        // We Will move this sooner or later to somewhere more appropriate
        this.props.showNotice(notice);
        if (cookieName) {
            const showNoticeWindow = jscookie_1.default.get(cookieName) !== 'false';
            if (showNoticeWindow)
                this.props.showModal('NOTICE_ALERT', {
                    modalTag: 'NOTICE_ALERT',
                    notice,
                    noticeCookieName: cookieName,
                    shortDateFormat: this.props.viewdata.get('shortDateFormat'),
                    timeFormat: this.props.viewdata.get('timeFormat')
                });
        }
    }
    onSocketShowNotice(data) {
        this.props.showNotice(data);
        const cookieName = data.name + '_' + helpers_1.default.formatDate(data.activeDate, 'MMMDDYYYY_HHmmss');
        this.showNotice(data, cookieName);
        helpers_1.default.resizeAll();
    }
    onSocketClearNotice() {
        this.props.clearNotice();
        this.props.hideModal('NOTICE_ALERT');
        helpers_1.default.resizeAll();
    }
    onSocketUpdateNotifications(data) {
        if (data.count !== this.notificationCount)
            this.notificationCount = data.count;
    }
    onSocketUpdateUsers(data) {
        delete data[this.props.sessionUser.username];
        const count = (0, lodash_1.size)(data);
        if (count !== this.activeUserCount)
            this.activeUserCount = count;
    }
    render() {
        const { loadingViewData, viewdata, sessionUser } = this.props;
        if (loadingViewData || !sessionUser)
            return <div className='top-nav'/>;
        return (<div>
        <react_helmet_async_1.Helmet>
          <meta name={'csrf-token'} content={viewdata.get('csrfToken')}/>
        </react_helmet_async_1.Helmet>
        {this.props.notice && <NoticeBanner_1.default notice={this.props.notice}/>}
        <div className={'uk-grid top-nav'}>
          <div className='uk-width-1-1'>
            <div className='top-bar' data-topbar>
              <div className='title-area uk-float-left'>
                <div className='logo'>
                  <img src={viewdata.get('logoImage')} alt='Logo' className={'site-logo'}/>
                </div>
              </div>
              <section className='top-bar-section uk-clearfix'>
                <div className='top-menu uk-float-right'>
                  <ul className='uk-subnav uk-margin-bottom-remove'>
                    {/* Start Create Ticket Perm */}
                    {sessionUser && helpers_1.default.canUser('tickets:create') && (<li className='top-bar-icon nopadding'>
                        <button title={'Create Ticket'} className={'anchor'} onClick={() => this.props.showModal('CREATE_TICKET')}>
                          <i className='material-icons'>&#xE145;</i>
                        </button>
                      </li>)}
                    {sessionUser && helpers_1.default.canUser('tickets:create') && (<li className='top-bar-icon nopadding nohover'>
                        <i className='material-icons separator'>remove</i>
                      </li>)}
                    {/* End Create Ticket Perm */}
                    <li className='top-bar-icon'>
                      <PDropdownTrigger_1.default target={this.conversationsDropdownPartial}>
                        <a title={'Conversations'} className='no-ajaxy uk-vertical-align' onClick={e => TopbarContainer_1.onConversationsClicked(e)}>
                          <i className='material-icons'>question_answer</i>
                        </a>
                      </PDropdownTrigger_1.default>
                    </li>
                    <li className='top-bar-icon'>
                      <PDropdownTrigger_1.default target={this.notificationsDropdownPartial}>
                        <a title={'Notifications'} className={'no-ajaxy uk-vertical-align'}>
                          <i className='material-icons'>notifications</i>
                          <span className={'alert uk-border-circle label ' + (this.notificationCount < 1 ? 'hide' : '')}>
                            {this.notificationCount}
                          </span>
                        </a>
                      </PDropdownTrigger_1.default>
                    </li>
                    {/*<li className='top-bar-icon'>*/}
                    {/*  <OffCanvasTrigger target={'online-user-list'}>*/}
                    {/*    <a title={'Online Users'} className='no-ajaxy'>*/}
                    {/*      <i className='material-icons'>people_alt</i>*/}
                    {/*      <span*/}
                    {/*        className={*/}
                    {/*          'online-user-count alert uk-border-circle label ' +*/}
                    {/*          (this.activeUserCount < 1 ? 'hide' : '')*/}
                    {/*        }*/}
                    {/*      >*/}
                    {/*        {this.activeUserCount}*/}
                    {/*      </span>*/}
                    {/*    </a>*/}
                    {/*  </OffCanvasTrigger>*/}
                    {/*</li>*/}
                    <li className='top-bar-icon nopadding nohover'>
                      <i className='material-icons separator'>remove</i>
                    </li>

                    <li className='profile-area profile-name'>
                      <span style={{ fontSize: 16 }}>{sessionUser.fullname}</span>
                      <div className='uk-position-relative uk-display-inline-block'>
                        <PDropdownTrigger_1.default target={this.profileDropdownPartial}>
                          <a href='#' title={sessionUser.fullname} className={'profile-pic no-ajaxy uk-vertical-align-middle'}>
                            <Avatar_1.default image={sessionUser.image} showOnlineBubble={true} userId={sessionUser._id} size={35} overrideBubbleSize={15}/>
                          </a>
                        </PDropdownTrigger_1.default>
                      </div>
                    </li>
                  </ul>
                  <notificationsDropdown_1.default forwardedRef={this.notificationsDropdownPartial} shortDateFormat={viewdata.get('shortDateFormat')} timezone={viewdata.get('timezone')} onViewAllNotificationsClick={() => this.props.showModal('VIEW_ALL_NOTIFICATIONS')}/>
                  <conversationsDropdown_1.default forwardedRef={this.conversationsDropdownPartial} shortDateFormat={viewdata.get('shortDateFormat')} timezone={viewdata.get('timezone')} socket={this.props.socket}/>
                  <profileDropdown_1.default forwardedRef={this.profileDropdownPartial}/>
                </div>
              </section>
            </div>
          </div>

          <onlineUserList_1.default timezone={viewdata.get('timezone')} users={viewdata.get('users').toArray()} sessionUser={this.props.sessionUser} socket={this.props.socket}/>
        </div>
      </div>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], TopbarContainer.prototype, "notificationCount", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], TopbarContainer.prototype, "activeUserCount", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], TopbarContainer.prototype, "showInfoBanner", void 0);
TopbarContainer = TopbarContainer_1 = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], TopbarContainer);
TopbarContainer.propTypes = {
    socket: prop_types_1.default.object.isRequired,
    sessionUser: prop_types_1.default.object,
    fetchViewData: prop_types_1.default.func.isRequired,
    loadingViewData: prop_types_1.default.bool.isRequired,
    viewdata: prop_types_1.default.object.isRequired,
    showModal: prop_types_1.default.func.isRequired,
    hideModal: prop_types_1.default.func.isRequired,
    showNotice: prop_types_1.default.func.isRequired,
    clearNotice: prop_types_1.default.func.isRequired,
    notice: prop_types_1.default.object
};
const mapStateToProps = state => ({
    socket: state.shared.socket,
    sessionUser: state.shared.sessionUser,
    notice: state.shared.notice,
    loadingViewData: state.common.loadingViewData,
    viewdata: state.common.viewdata
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { fetchViewData: common_1.fetchViewData, showModal: common_1.showModal, hideModal: common_1.hideModal, showNotice: common_1.showNotice, clearNotice: common_1.clearNotice })(TopbarContainer);
