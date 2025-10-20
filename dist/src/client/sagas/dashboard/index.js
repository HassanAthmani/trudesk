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
 *  Updated:    7/2/22 5:23 AM
 *  Copyright (c) 2014-2022. Trudesk Inc (Chris Brame) All rights reserved.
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
function* fetchDashboardData({ payload, meta }) {
    yield (0, effects_1.put)({ type: types_1.FETCH_DASHBOARD_DATA.PENDING });
    try {
        const response = yield (0, effects_1.call)(api_1.default.dashboard.getData, payload);
        yield (0, effects_1.put)({ type: types_1.FETCH_DASHBOARD_DATA.SUCCESS, response, meta });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.FETCH_DASHBOARD_DATA.ERROR, error });
    }
}
function* fetchDashboardTopGroups({ payload }) {
    yield (0, effects_1.put)({ type: types_1.FETCH_DASHBOARD_TOP_GROUPS.PENDING });
    try {
        const response = yield (0, effects_1.call)(api_1.default.dashboard.getTopGroups, payload);
        yield (0, effects_1.put)({ type: types_1.FETCH_DASHBOARD_TOP_GROUPS.SUCCESS, response });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.FETCH_DASHBOARD_TOP_GROUPS.ERROR, error });
    }
}
function* fetchDashboardTopTags({ payload }) {
    yield (0, effects_1.put)({ type: types_1.FETCH_DASHBOARD_TOP_TAGS.PENDING });
    try {
        const response = yield (0, effects_1.call)(api_1.default.dashboard.getTopTags, payload);
        yield (0, effects_1.put)({ type: types_1.FETCH_DASHBOARD_TOP_TAGS.SUCCESS, response });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.FETCH_DASHBOARD_TOP_TAGS.ERROR, error });
    }
}
function* fetchDashboardOverdueTickets({ payload }) {
    yield (0, effects_1.put)({ type: types_1.FETCH_DASHBOARD_OVERDUE_TICKETS.PENDING });
    try {
        const response = yield (0, effects_1.call)(api_1.default.dashboard.getOverdueTickets, payload);
        yield (0, effects_1.put)({ type: types_1.FETCH_DASHBOARD_OVERDUE_TICKETS.SUCCESS, response });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.FETCH_DASHBOARD_OVERDUE_TICKETS.ERROR, error });
    }
}
function* watcher() {
    yield (0, effects_1.takeLatest)(types_1.FETCH_DASHBOARD_DATA.ACTION, fetchDashboardData);
    yield (0, effects_1.takeLatest)(types_1.FETCH_DASHBOARD_TOP_GROUPS.ACTION, fetchDashboardTopGroups);
    yield (0, effects_1.takeLatest)(types_1.FETCH_DASHBOARD_TOP_TAGS.ACTION, fetchDashboardTopTags);
    yield (0, effects_1.takeLatest)(types_1.FETCH_DASHBOARD_OVERDUE_TICKETS.ACTION, fetchDashboardOverdueTickets);
}
exports.default = watcher;
