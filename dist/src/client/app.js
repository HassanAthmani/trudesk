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
exports.store = void 0;
const react_1 = __importDefault(require("react"));
const react_dom_1 = __importDefault(require("react-dom"));
const redux_1 = require("redux");
const react_redux_1 = require("react-redux");
const redux_saga_1 = __importDefault(require("redux-saga"));
const redux_saga_thunk_1 = require("redux-saga-thunk");
const reducers_1 = __importDefault(require("./reducers"));
const sagas_1 = __importDefault(require("./sagas"));
const react_singleton_hook_1 = require("react-singleton-hook");
const App_1 = __importDefault(require("./app/App"));
const Modals_1 = __importDefault(require("./containers/Modals"));
const SocketGlobal_1 = __importDefault(require("containers/Global/SocketGlobal"));
const sessionLoader_1 = __importDefault(require("lib/sessionLoader"));
const HotKeysGlobal_1 = __importDefault(require("containers/Global/HotKeysGlobal"));
const BackupRestoreOverlay_1 = __importDefault(require("containers/Global/BackupRestoreOverlay"));
const ChatDock_1 = __importDefault(require("containers/Global/ChatDock"));
const sagaMiddleware = (0, redux_saga_1.default)();
/*eslint-disable */
const composeSetup = process.env.NODE_ENV !== 'production' && typeof window === 'object' && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
    ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
    : redux_1.compose;
/*eslint-enable */
// if (process.env.NODE_ENV !== 'production') {
localStorage.setItem('debug', 'trudesk:*'); // Enable logger
// }
exports.store = (0, redux_1.createStore)(reducers_1.default, composeSetup((0, redux_1.applyMiddleware)(redux_saga_thunk_1.middleware, sagaMiddleware)));
// This is need to call an action from angular
// Goal: remove this once angular is fully removed
window.react = {
    redux: exports.store
};
sagaMiddleware.run(sagas_1.default);
// Mount Globals
if (document.getElementById('globals')) {
    const GlobalsRoot = (<react_redux_1.Provider store={exports.store}>
      <>
        <react_singleton_hook_1.SingletonHooksContainer />
        <sessionLoader_1.default />
        <SocketGlobal_1.default />
        {/*<HotKeysGlobal />*/}

        {/*<ChatDock />*/}
        <BackupRestoreOverlay_1.default />
      </>
    </react_redux_1.Provider>);
    // ReactDOM.render(GlobalsRoot, document.getElementById('globals'))
}
if (document.getElementById('modal-wrapper')) {
    const RootModal = (<react_redux_1.Provider store={exports.store}>
      <Modals_1.default />
    </react_redux_1.Provider>);
    react_dom_1.default.render(RootModal, document.getElementById('modal-wrapper'));
}
if (document.getElementById('trudesk')) {
    const AppWithStore = <App_1.default store={exports.store}/>;
    react_dom_1.default.render(AppWithStore, document.getElementById('trudesk'));
}
