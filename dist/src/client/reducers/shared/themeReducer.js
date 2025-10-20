"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const immutable_1 = require("immutable");
const redux_actions_1 = require("redux-actions");
const types_1 = require("actions/types");
const initialState = {
    loading: false,
    siteTitle: '',
    customLogo: false,
    customLogoUrl: '',
    customFavicon: false,
    customFaviconUrl: '',
    autoDark: false,
    themeLight: 'light',
    themeDark: 'noctis',
    headerBG: '#42464d',
    headerPrimary: '#f6f7f8',
    primary: '#606771',
    secondary: '#f7f8fa',
    tertiary: '#e74c3c',
    quaternary: '#e6e7e8'
};
const reducer = (0, redux_actions_1.handleActions)({
    [types_1.FETCH_THEME.PENDING]: state => ({
        ...state,
        loading: true
    }),
    [types_1.FETCH_THEME.SUCCESS]: (state, action) => {
        const theme = action.response.theme;
        if (!theme)
            return { ...state, loading: false };
        return {
            ...state,
            loading: false,
            siteTitle: (0, immutable_1.fromJS)(theme.siteTitle),
            customLogo: (0, immutable_1.fromJS)(theme.customLogo),
            customLogoUrl: (0, immutable_1.fromJS)(theme.customLogoUrl),
            customFavicon: (0, immutable_1.fromJS)(theme.customFavicon),
            customFaviconUrl: (0, immutable_1.fromJS)(theme.customFaviconUrl),
            autoDark: (0, immutable_1.fromJS)(theme.autoDark),
            themeLight: (0, immutable_1.fromJS)(theme.themeLight),
            themeDark: (0, immutable_1.fromJS)(theme.themeDark),
            headerBG: (0, immutable_1.fromJS)(theme.headerBG),
            headerPrimary: (0, immutable_1.fromJS)(theme.headerPrimary),
            primary: (0, immutable_1.fromJS)(theme.primary),
            secondary: (0, immutable_1.fromJS)(theme.secondary),
            tertiary: (0, immutable_1.fromJS)(theme.tertiary),
            quaternary: (0, immutable_1.fromJS)(theme.quaternary)
        };
    },
    [types_1.FETCH_THEME.ERROR]: state => ({
        ...state,
        loading: false
    })
}, initialState);
exports.default = reducer;
