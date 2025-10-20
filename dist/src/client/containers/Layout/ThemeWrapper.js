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
 *  Updated:    7/7/19 1:19 PM
 *  Copyright (c) 2019 Trudesk, Inc. All rights reserved.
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
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const react_helmet_async_1 = require("react-helmet-async");
const TitleContext_1 = __importStar(require("app/TitleContext"));
const common_1 = require("actions/common");
const theme_1 = __importDefault(require("../../lib/theme"));
const themeColors_1 = __importDefault(require("../../lib/themeColors"));
class ThemeWrapper extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.state = {
            assets: null,
            title: 'Trudesk &middot;'
        };
    }
    componentDidMount() {
        // this.props.fetchViewSettings()
        this.props.fetchTheme();
        this.loadTheme();
    }
    componentDidUpdate() {
        this.loadTheme();
    }
    loadTheme() {
        let theme = this.props.theme;
        if (!theme)
            return;
        if (window.matchMedia && this.props.theme.autoDark) {
            const darkThemePerf = window.matchMedia('(prefers-color-scheme: dark)');
            darkThemePerf.addEventListener('change', event => {
                const newColorScheme = event.matches ? this.props.theme.themeDark : this.props.theme.themeLight;
                theme = themeColors_1.default[newColorScheme];
                this.setColorScheme(theme);
            });
            const newColorScheme = darkThemePerf.matches ? this.props.theme.themeDark : this.props.theme.themeLight;
            theme = themeColors_1.default[newColorScheme];
            this.setColorScheme(theme);
        }
    }
    setColorScheme(theme) {
        const colorScheme = {
            headerBG: theme.headerBG,
            headerPrimary: theme.headerPrimary,
            primary: theme.primary,
            secondary: theme.secondary,
            tertiary: theme.tertiary,
            quaternary: theme.quaternary
        };
        (0, theme_1.default)(colorScheme);
    }
    render() {
        if (this.props.theme.loading)
            return null;
        // const customFavicon = this.props.theme.customFavicon || false
        // const customFaviconUrl = customFavicon ? this.props.theme.customFaviconUrl : 'favicon.ico'
        const title = this.props.theme.siteTitle + ' · ' || '';
        (0, TitleContext_1.setTitle)(title);
        return (<react_helmet_async_1.HelmetProvider>
        <TitleContext_1.default.Provider value={{ title }} displayName={'Title Context'}>
          <react_helmet_async_1.Helmet>
            <title>{title}</title>
            {/*<link rel={'shortcut icon'} href={`https://files.trudesk.io/${customFaviconUrl}`} />*/}
          </react_helmet_async_1.Helmet>
          {this.props.children}
        </TitleContext_1.default.Provider>
      </react_helmet_async_1.HelmetProvider>);
    }
}
ThemeWrapper.propTypes = {
    common: prop_types_1.default.object.isRequired,
    theme: prop_types_1.default.object.isRequired,
    children: prop_types_1.default.any,
    fetchTheme: prop_types_1.default.func.isRequired
};
const mapStateToProps = state => ({
    theme: state.theme,
    common: state.common
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { fetchTheme: common_1.fetchTheme })(ThemeWrapper);
