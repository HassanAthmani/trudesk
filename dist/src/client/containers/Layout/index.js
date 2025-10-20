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
const prop_types_1 = __importDefault(require("prop-types"));
const SessionContext_1 = __importDefault(require("../../app/SessionContext"));
const TopbarContainer_1 = __importDefault(require("containers/Topbar/TopbarContainer"));
const SpinLoader_1 = __importDefault(require("components/SpinLoader"));
const Sidebar_1 = __importDefault(require("components/Nav/Sidebar"));
const ThemeWrapper_1 = __importDefault(require("containers/Layout/ThemeWrapper"));
const react_singleton_hook_1 = require("react-singleton-hook");
const SocketGlobal_1 = __importDefault(require("containers/Global/SocketGlobal"));
const BackupRestoreOverlay_1 = __importDefault(require("containers/Global/BackupRestoreOverlay"));
const ChatDock_1 = __importDefault(require("containers/Global/ChatDock"));
const Layout = ({ children }) => {
    return (<react_1.Fragment>
      <SessionContext_1.default.Consumer>
        {({ session: { user } }) => {
            if (!user) {
                return (<ThemeWrapper_1.default>
                <react_1.Suspense fallback={<SpinLoader_1.default active={true} fullScreen={true}/>}>{children}</react_1.Suspense>
              </ThemeWrapper_1.default>);
            }
            else if (user) {
                return (<ThemeWrapper_1.default>
                <>
                  <react_singleton_hook_1.SingletonHooksContainer />
                  <SocketGlobal_1.default />
                  {/*<HotKeysGlobal />*/}

                  <ChatDock_1.default />
                  <BackupRestoreOverlay_1.default />
                </>

                <TopbarContainer_1.default />
                <Sidebar_1.default sessionUser={user}/>

                <div id={'page-content'} style={{ marginLeft: 57, position: 'relative' }}>
                  <react_1.Suspense fallback={<div />}>{children}</react_1.Suspense>
                </div>
              </ThemeWrapper_1.default>);
            }
        }}
      </SessionContext_1.default.Consumer>
    </react_1.Fragment>);
};
Layout.propTypes = {
    children: prop_types_1.default.any.isRequired
};
exports.default = Layout;
