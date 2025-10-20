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
const axios_1 = __importDefault(require("api/axios"));
const api_1 = __importDefault(require("api"));
const types_1 = require("actions/types");
const logger_1 = __importDefault(require("../../logger"));
const helpers_1 = __importDefault(require("lib/helpers"));
function fetchSettings() {
    return axios_1.default
        .get('/api/v2/settings')
        .then(res => {
        return res.data;
    })
        .catch(error => {
        throw error.response;
    });
}
function* fetchFlow({ payload }) {
    try {
        const response = yield (0, effects_1.call)(fetchSettings, payload);
        yield (0, effects_1.put)({ type: types_1.FETCH_SETTINGS.SUCCESS, response });
    }
    catch (error) {
        // if (error.status === (401 || 403))
        //     yield put({type: LOGOUT});
        helpers_1.default.UI.showSnackbar('Unable to get settings. Check Console', true);
        yield (0, effects_1.put)({ type: types_1.FETCH_SETTINGS.ERROR, error });
    }
}
function* updateSetting({ payload, meta }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.settings.update, [payload]);
        if (!payload.noSnackbar)
            helpers_1.default.UI.showSnackbar('Setting Saved Successfully', false);
        yield (0, effects_1.put)({ type: types_1.UPDATE_SETTING.SUCCESS, response, payload, meta });
    }
    catch (error) {
        yield (0, effects_1.put)({ type: types_1.UPDATE_SETTING.ERROR, error, meta });
    }
}
function* updateMultipleSettings({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.settings.update, payload);
        yield (0, effects_1.put)({ type: types_1.UPDATE_MULTIPLE_SETTINGS.SUCCESS, response });
        helpers_1.default.UI.showSnackbar('Setting saved successfully.', false);
        yield (0, effects_1.put)({ type: types_1.FETCH_SETTINGS.ACTION });
    }
    catch (error) {
        helpers_1.default.UI.showSnackbar(error, true);
        yield (0, effects_1.put)({ type: types_1.UPDATE_MULTIPLE_SETTINGS.ERROR, error });
    }
}
function* updateColorScheme({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.settings.update, payload);
        yield (0, effects_1.put)({ type: types_1.UPDATE_COLORSCHEME.SUCCESS, response });
        // yield call(api.settings.buildSass)
        helpers_1.default.UI.showSnackbar('Setting saved successfully. Reloading...', false);
        setTimeout(function () {
            window.location.reload();
        }, 1000);
    }
    catch (error) {
        helpers_1.default.UI.showSnackbar(error, true);
        yield (0, effects_1.put)({ type: types_1.UPDATE_MULTIPLE_SETTINGS.ERROR, error });
    }
}
function* checkMongoDBTools({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.settings.hasMongoDBTools, payload);
        yield (0, effects_1.put)({ type: types_1.FETCH_MONGODB_TOOLS.SUCCESS, response });
    }
    catch (error) {
        yield (0, effects_1.put)({ type: types_1.FETCH_MONGODB_TOOLS.ERROR, error });
    }
}
function* fetchBackups() {
    try {
        const response = yield (0, effects_1.call)(api_1.default.settings.fetchBackups);
        yield (0, effects_1.put)({ type: types_1.FETCH_BACKUPS.SUCCESS, response });
    }
    catch (error) {
        const errorText = error.response.data.error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.FETCH_BACKUPS.ERROR, error });
    }
}
function* backupNow() {
    try {
        yield (0, effects_1.put)({ type: types_1.BACKUP_NOW.PENDING });
        const response = yield (0, effects_1.call)(api_1.default.settings.backupNow);
        yield (0, effects_1.put)({ type: types_1.BACKUP_NOW.SUCCESS, response });
        yield (0, effects_1.put)({ type: types_1.FETCH_BACKUPS.ACTION });
        helpers_1.default.UI.showSnackbar('Backup completed successfully');
    }
    catch (error) {
        if (!error.response)
            return logger_1.default.error(error);
        const errorText = error.response.data.error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.BACKUP_NOW.ERROR, error });
    }
}
function* fetchDeletedTickets() {
    try {
        yield (0, effects_1.put)({ type: types_1.FETCH_DELETED_TICKETS.PENDING });
        const response = yield (0, effects_1.call)(api_1.default.settings.fetchDeletedTickets);
        yield (0, effects_1.put)({ type: types_1.FETCH_DELETED_TICKETS.SUCCESS, response });
    }
    catch (error) {
        const errorText = error.response.data.error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.FETCH_DELETED_TICKETS.ERROR, error });
    }
}
function* restoreDeletedTicket({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.settings.restoreDeletedTicket, payload);
        yield (0, effects_1.put)({ type: types_1.RESTORE_DELETED_TICKET.SUCCESS, response, payload });
        helpers_1.default.UI.showSnackbar('Ticket Restored');
    }
    catch (error) {
        const errorText = error.response.data.error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.RESTORE_DELETED_TICKET.ERROR, error });
    }
}
function* permDeleteTicket({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.settings.permDeleteTicket, payload);
        yield (0, effects_1.put)({ type: types_1.PERM_DELETE_TICKET.SUCCESS, response, payload });
        helpers_1.default.UI.showSnackbar('Ticket Deleted');
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.PERM_DELETE_TICKET.ERROR, error });
    }
}
function* updateRoleOrder({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.settings.updateRoleOrder, payload);
        yield (0, effects_1.put)({ type: types_1.UPDATE_ROLE_ORDER.SUCCESS, response });
    }
    catch (error) {
        const errorText = error.response.data.error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.UPDATE_ROLE_ORDER.ERROR, error });
    }
}
function* updatePermissions({ payload }) {
    try {
        yield (0, effects_1.put)({ type: types_1.UPDATE_PERMISSIONS.PENDING });
        const response = yield (0, effects_1.call)(api_1.default.settings.updatePermissions, payload);
        yield (0, effects_1.put)({ type: types_1.UPDATE_PERMISSIONS.SUCCESS, response });
        helpers_1.default.UI.showSnackbar('Updated Role. Flushing Permissions...');
    }
    catch (error) {
        const errorText = error.response.data.error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.UPDATE_PERMISSIONS.ERROR, error });
    }
}
function* createRole({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.settings.createRole, payload);
        yield (0, effects_1.put)({ type: types_1.CREATE_ROLE.SUCCESS, response });
        yield (0, effects_1.put)({ type: types_1.FETCH_ROLES.ACTION });
        yield (0, effects_1.put)({ type: types_1.HIDE_MODAL });
    }
    catch (error) {
        const errorText = error.response.data.error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.CREATE_ROLE.ERROR, error });
    }
}
function* deleteRole({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.settings.deleteRole, payload);
        yield (0, effects_1.put)({ type: types_1.DELETE_ROLE.SUCCESS, response });
        yield (0, effects_1.put)({ type: types_1.FETCH_ROLES.ACTION });
        yield (0, effects_1.put)({ type: types_1.HIDE_MODAL });
        helpers_1.default.UI.showSnackbar('Role successfully deleted');
    }
    catch (error) {
        const errorText = error.response.data.error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.DELETE_ROLE.ERROR, error });
    }
}
function* settingsWatcher() {
    yield (0, effects_1.takeLatest)(types_1.FETCH_SETTINGS.ACTION, fetchFlow);
    yield (0, effects_1.takeLatest)(types_1.UPDATE_SETTING.ACTION, updateSetting);
    yield (0, effects_1.takeLatest)(types_1.UPDATE_MULTIPLE_SETTINGS.ACTION, updateMultipleSettings);
    yield (0, effects_1.takeLatest)(types_1.UPDATE_COLORSCHEME.ACTION, updateColorScheme);
    yield (0, effects_1.takeLatest)(types_1.FETCH_MONGODB_TOOLS.ACTION, checkMongoDBTools);
    yield (0, effects_1.takeLatest)(types_1.FETCH_BACKUPS.ACTION, fetchBackups);
    yield (0, effects_1.takeLatest)(types_1.BACKUP_NOW.ACTION, backupNow);
    yield (0, effects_1.takeLatest)(types_1.FETCH_DELETED_TICKETS.ACTION, fetchDeletedTickets);
    yield (0, effects_1.takeLatest)(types_1.RESTORE_DELETED_TICKET.ACTION, restoreDeletedTicket);
    yield (0, effects_1.takeLatest)(types_1.PERM_DELETE_TICKET.ACTION, permDeleteTicket);
    yield (0, effects_1.takeLatest)(types_1.UPDATE_ROLE_ORDER.ACTION, updateRoleOrder);
    yield (0, effects_1.takeLatest)(types_1.UPDATE_PERMISSIONS.ACTION, updatePermissions);
    yield (0, effects_1.takeLatest)(types_1.CREATE_ROLE.ACTION, createRole);
    yield (0, effects_1.takeLatest)(types_1.DELETE_ROLE.ACTION, deleteRole);
}
exports.default = settingsWatcher;
