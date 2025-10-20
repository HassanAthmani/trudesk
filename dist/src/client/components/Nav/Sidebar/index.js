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
const react_redux_1 = require("react-redux");
const prop_types_1 = __importDefault(require("prop-types"));
const SidebarItem_1 = __importDefault(require("components/Nav/SidebarItem"));
const NavSeparator_1 = __importDefault(require("components/Nav/NavSeparator"));
const Submenu_1 = __importDefault(require("components/Nav/Submenu"));
const SubmenuItem_1 = __importDefault(require("components/Nav/SubmenuItem"));
const clsx_1 = __importDefault(require("clsx"));
const SidebarContent_1 = require("../SidebarContent");
const nav_1 = require("actions/nav");
const helpers_1 = __importDefault(require("lib/helpers"));
function Location({ children }) {
    let location = (0, react_router_dom_1.useLocation)();
    return <>{children({ location })}</>;
}
class Sidebar extends react_1.default.Component {
    constructor(props) {
        super(props);
    }
    componentDidMount() {
        // Helpers.UI.getPlugins((err, result) => {
        //   if (!err && result.plugins) {
        //     this.setState({ plugins: result.plugins })
        //   }
        // })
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
        const { isOpen, sessionUser } = this.props;
        if (!sessionUser)
            return null;
        return (<react_1.Fragment>
        <div className={(0, clsx_1.default)('sidebar', 'nopadding', this.props.notice && 'has-notice')} style={{ overflowX: 'hidden' }} data-scroll-opacitymax='0.1'>
          <div className='side-nav-container' style={{ minHeight: 'calc(100% - 53px)' }}>
            <ul className='side-nav'>
              <Location>
                {({ location: { pathname } }) => {
                return SidebarContent_1.menu.map((item, idx) => {
                    if (item.divider) {
                        return <NavSeparator_1.default key={new Date()}/>;
                    }
                    if (item.options) {
                        if (item.perm && helpers_1.default.canUser(item.perm, true)) {
                            return (<SidebarItem_1.default key={item.url} text={item.label} icon={item.icon} active={pathname.startsWith(item.url)} href={item.url} hasSubmenu={true} subMenuTarget={item.label.toLowerCase()}>
                            <Submenu_1.default id={item.label.toLowerCase()} title={item.showTitle !== false && item.label} 
                            // subMenuOpen={pathname.startsWith(item.url)}
                            subMenuOpen={false} sidebarOpen={isOpen}>
                              {item.options.map(subItem => {
                                    if (subItem.divider) {
                                        return <NavSeparator_1.default key={new Date()}/>;
                                    }
                                    if (subItem.perm && helpers_1.default.canUser(subItem.perm, true)) {
                                        return (<SubmenuItem_1.default key={subItem.url} href={subItem.url} text={subItem.label} icon={subItem.icon} active={pathname.startsWith(subItem.url)}/>);
                                    }
                                    else if (!subItem.perm) {
                                        return (<SubmenuItem_1.default key={subItem.url} href={subItem.url} text={subItem.label} icon={subItem.icon} active={pathname.startsWith(subItem.url)}/>);
                                    }
                                })}
                            </Submenu_1.default>
                          </SidebarItem_1.default>);
                        }
                    }
                    return (<react_1.Fragment key={item.label + idx}>
                        {item.perm && helpers_1.default.canUser(item.perm, true) && (<SidebarItem_1.default key={item.url} text={item.label} icon={item.icon} href={item.url} active={pathname.startsWith(item.url)}/>)}
                        {!item.perm && item.customer === true && helpers_1.default.canUser('customer:*', false) && (<SidebarItem_1.default key={item.url} text={item.label} icon={item.icon} href={item.url} active={pathname.startsWith(item.url)}/>)}
                        {!item.perm && item.cloud && (sessionUser.cloudOwner || sessionUser.hasCloudPerm) && (<SidebarItem_1.default key={item.url} text={item.label} icon={item.icon} href={item.url} active={pathname.startsWith(item.url)}/>)}
                        {!item.perm && !item.cloud && !item.customer && (<SidebarItem_1.default key={item.url} text={item.label} icon={item.icon} href={item.url} active={pathname.startsWith(item.url)}/>)}
                      </react_1.Fragment>);
                });
            }}
              </Location>
            </ul>
          </div>
          {/*<SidebarExpandButton />*/}
        </div>
        <div className='sidebar-to-right'/>
      </react_1.Fragment>);
    }
}
Sidebar.propTypes = {
    updateNavChange: prop_types_1.default.func.isRequired,
    activeItem: prop_types_1.default.string.isRequired,
    activeSubItem: prop_types_1.default.string.isRequired,
    sessionUser: prop_types_1.default.object,
    notice: prop_types_1.default.object,
    plugins: prop_types_1.default.array,
    isOpen: prop_types_1.default.bool
};
const mapStateToProps = state => ({
    activeItem: state.sidebar.activeItem,
    activeSubItem: state.sidebar.activeSubItem,
    sessionUser: state.shared.sessionUser,
    notice: state.shared.notice
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { updateNavChange: nav_1.updateNavChange })(Sidebar);
