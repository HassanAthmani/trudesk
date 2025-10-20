"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const react_dom_1 = __importDefault(require("react-dom"));
const lib_history_1 = require("lib/lib-history");
const react_router_dom_1 = require("react-router-dom");
const Layout_1 = __importDefault(require("containers/Install/Layout"));
const Routes_1 = __importDefault(require("./Routes"));
require("lib/vendor/normalize/normalize.min.css");
require("lib/vendor/uikit/css/uikit.css");
require("lib/vendor/uikit/css/uikit_custom.css");
require("lib/plugins/snackbar.css");
require("./install-styles.sass");
// import 'sass/app.sass'
// import axios from 'api/axios'
const install_helpers_1 = __importDefault(require("./install-helpers"));
// import * as $ from 'jquery'
const InstallApp = () => {
    return (<react_router_dom_1.unstable_HistoryRouter history={lib_history_1.history}>
      <Layout_1.default>
        <Routes_1.default />
      </Layout_1.default>
    </react_router_dom_1.unstable_HistoryRouter>);
};
if (document.getElementById('trudesk-install')) {
    const app = <InstallApp />;
    react_dom_1.default.render(app, document.getElementById('trudesk-install'));
}
