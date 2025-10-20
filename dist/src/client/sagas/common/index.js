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
const effects_1 = require("redux-saga/effects");
const api_1 = __importDefault(require("../../api"));
const types_1 = require("actions/types");
const logger_1 = __importDefault(require("../../logger"));
const helpers_1 = __importDefault(require("lib/helpers"));
function* initSocket({ meta }) {
    try {
        const socketInitialized = yield (0, effects_1.select)(state => state.shared.socketInitialized);
        if (socketInitialized)
            return;
        const s = io.connect({
            transports: ['polling', 'websocket']
        });
        yield (0, effects_1.put)({ type: types_1.INIT_SOCKET.SUCCESS, payload: { socket: s }, meta });
    }
    catch (error) {
        logger_1.default.error(error);
        yield (0, effects_1.put)({ type: types_1.INIT_SOCKET.ERROR, error });
    }
}
function* updateSocket({ payload }) {
    try {
        const s = payload.socket;
        yield (0, effects_1.put)({ type: types_1.UPDATE_SOCKET.SUCCESS, payload: { socket: s } });
    }
    catch (error) {
        logger_1.default.error(error);
        yield (0, effects_1.put)({ type: types_1.UPDATE_SOCKET.ERROR, error });
    }
}
function* setSessionUser({ payload }) {
    try {
        if (payload && payload.clear) {
            yield (0, effects_1.put)({ type: types_1.SET_SESSION_USER.SUCCESS, payload: { sessionUser: null } });
        }
        else {
            const response = yield (0, effects_1.call)(api_1.default.common.getSessionUser, payload);
            yield (0, effects_1.put)({ type: types_1.SET_SESSION_USER.SUCCESS, payload: { sessionUser: response } });
        }
    }
    catch (error) {
        console.log(error);
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
        }
        yield (0, effects_1.put)({ type: types_1.SET_SESSION_USER.ERROR, error });
    }
}
function* fetchTheme({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.common.fetchTheme, payload);
        yield (0, effects_1.put)({ type: types_1.FETCH_THEME.SUCCESS, response });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.FETCH_THEME.ERROR, error });
    }
}
function* fetchRoles({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.common.fetchRoles, payload);
        yield (0, effects_1.put)({ type: types_1.FETCH_ROLES.SUCCESS, response });
    }
    catch (error) {
        const errorText = error.response.data.error;
        logger_1.default.error(errorText, error.response);
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.FETCH_ROLES.ERROR, error });
    }
}
function* fetchViewData({ payload, meta }) {
    yield (0, effects_1.put)({ type: types_1.FETCH_VIEWDATA.PENDING });
    try {
        const response = yield (0, effects_1.call)(api_1.default.common.fetchViewData);
        yield (0, effects_1.put)({ type: types_1.FETCH_VIEWDATA.SUCCESS, payload: { response, payload }, meta });
    }
    catch (error) {
        let errorText = '';
        if (error.response)
            errorText = error.response.data.error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        logger_1.default.error(errorText, error.response || error);
        yield (0, effects_1.put)({ type: types_1.FETCH_VIEWDATA.ERROR, error });
    }
}
function* fetchReleases({ payload }) {
    yield (0, effects_1.put)({ type: types_1.FETCH_RELEASES.PENDING });
    try {
        const response = yield (0, effects_1.call)(api_1.default.common.fetchReleases, payload);
        yield (0, effects_1.put)({ type: types_1.FETCH_RELEASES.SUCCESS, response });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.FETCH_RELEASES.ERROR, error });
    }
}
function* fetchAboutStats({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.common.fetchAboutStats, payload);
        yield (0, effects_1.put)({ type: types_1.FETCH_ABOUT_STATS.SUCCESS, response });
    }
    catch (error) {
        console.log(error);
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.FETCH_ABOUT_STATS.ERROR, error });
    }
}
function* watcher() {
    yield (0, effects_1.takeLatest)(types_1.INIT_SOCKET.ACTION, initSocket);
    yield (0, effects_1.takeLatest)(types_1.UPDATE_SOCKET.ACTION, updateSocket);
    yield (0, effects_1.takeLatest)(types_1.SET_SESSION_USER.ACTION, setSessionUser);
    yield (0, effects_1.takeLatest)(types_1.FETCH_THEME.ACTION, fetchTheme);
    yield (0, effects_1.takeLatest)(types_1.FETCH_ROLES.ACTION, fetchRoles);
    yield (0, effects_1.takeLatest)(types_1.FETCH_VIEWDATA.ACTION, fetchViewData);
    yield (0, effects_1.takeLatest)(types_1.FETCH_RELEASES.ACTION, fetchReleases);
    yield (0, effects_1.takeLatest)(types_1.FETCH_ABOUT_STATS.ACTION, fetchAboutStats);
}
exports.default = watcher;
