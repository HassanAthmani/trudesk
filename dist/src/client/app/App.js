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
const lib_history_1 = require("lib/lib-history");
const react_router_dom_1 = require("react-router-dom");
const react_redux_1 = require("react-redux");
const SessionContext_1 = __importStar(require("./SessionContext"));
const RolesContext_1 = __importStar(require("app/RolesContext"));
const Routes_1 = __importDefault(require("./Routes"));
const Layout_1 = __importDefault(require("containers/Layout"));
const ThemeWrapper_1 = __importDefault(require("containers/Layout/ThemeWrapper"));
require("lib/vendor/normalize/normalize.min.css");
require("lib/vendor/chosen/chosen.css");
require("lib/vendor/metricsgraphics/metricsgraphics.css");
// import 'lib/vendor/uikit/css/font-awesome.min.css'
require("@fortawesome/fontawesome-free/js/all");
require("@fortawesome/fontawesome-free/css/all.min.css");
require("lib/vendor/uikit/css/uikit.css");
require("lib/vendor/uikit/css/uikit_custom.css");
require("lib/plugins/snackbar.css");
require("lib/vendor/c3/c3.css");
require("lib/vendor/multiselect/css/multi-select.css");
require("lib/vendor/formvalidator/theme-default.css");
require("lib/vendor/easymde/dist/easymde.min.css");
// import 'lib/vendor/grapesjs/css/grapes.min.css'
require("sass/app.sass");
require("pace");
const axios_1 = __importDefault(require("api/axios"));
const SpinLoader_1 = __importDefault(require("components/SpinLoader"));
const useTrudeskReady_1 = __importDefault(require("lib/useTrudeskReady"));
const helpers_1 = __importDefault(require("lib/helpers"));
const DotLoader_1 = __importDefault(require("components/DotLoader"));
const react_helmet_async_1 = require("react-helmet-async");
const App = ({ store }) => {
    const [session, setSession] = (0, react_1.useState)((0, SessionContext_1.getSession)());
    const [pending, setPending] = (0, react_1.useState)(true);
    const [error, setError] = (0, react_1.useState)(null);
    const [roles, setRoles] = (0, react_1.useState)((0, RolesContext_1.getRoles)());
    const [ready, setReady] = (0, react_1.useState)(false);
    (0, useTrudeskReady_1.default)(() => {
        setReady(true);
    });
    (0, react_1.useEffect)(() => {
        const theSession = async () => {
            setPending(true);
            try {
                const data = await axios_1.default.post('/api/v2/token').then(res => res.data);
                if (data.token)
                    setSession((0, SessionContext_1.saveSession)(data));
                setPending(false);
            }
            catch (e) {
                if (e.response?.status === 401) {
                    setPending(false);
                }
                else {
                    setError(e);
                    setPending(false);
                }
            }
        };
        helpers_1.default.init();
        theSession();
    }, []);
    // Bypass loading for now
    if (pending)
        return null;
    // if (pending) {
    //   return (
    //     <Provider store={store}>
    //       <ThemeWrapper>
    //         <DotLoader active={true} fullScreen={true} />
    //       </ThemeWrapper>
    //     </Provider>
    //   )
    // }
    if (error) {
        return <div>{error.message}</div>;
    }
    return (<react_redux_1.Provider store={store}>
      <DotLoader_1.default active={!ready} animate={true}/>
      <SessionContext_1.default.Provider value={{ session, setSession }} displayName={'Session Context'}>
        <RolesContext_1.default.Provider value={{ roles, setRoles }} displayName={'Role Context'}>
          <react_router_dom_1.unstable_HistoryRouter history={lib_history_1.history}>
            <Layout_1.default>
              <Routes_1.default />
            </Layout_1.default>
          </react_router_dom_1.unstable_HistoryRouter>
        </RolesContext_1.default.Provider>
      </SessionContext_1.default.Provider>
    </react_redux_1.Provider>);
};
App.propTypes = {
    store: prop_types_1.default.object.isRequired
};
exports.default = App;
