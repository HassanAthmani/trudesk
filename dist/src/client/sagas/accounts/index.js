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
 *  Updated:    2/24/19 2:48 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const effects_1 = require("redux-saga/effects");
const types_1 = require("actions/types");
const logger_1 = __importDefault(require("../../logger"));
const api_1 = __importDefault(require("../../api"));
const helpers_1 = __importDefault(require("lib/helpers"));
function* fetchAccounts({ payload, meta }) {
    yield (0, effects_1.put)({ type: types_1.FETCH_ACCOUNTS.PENDING });
    try {
        const response = yield (0, effects_1.call)(api_1.default.accounts.getWithPage, payload);
        yield (0, effects_1.put)({ type: types_1.FETCH_ACCOUNTS.SUCCESS, payload: { response, payload }, meta });
    }
    catch (error) {
        let errorText = '';
        if (error.response)
            errorText = error.response.data.error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        logger_1.default.error(errorText, error.response || error);
        yield (0, effects_1.put)({ type: types_1.FETCH_ACCOUNTS.ERROR, error });
    }
}
function* fetchAccountsCreateTicket({ payload, meta }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.accounts.getWithPage, payload);
        yield (0, effects_1.put)({ type: types_1.FETCH_ACCOUNTS_CREATE_TICKET.SUCCESS, payload: { response, payload }, meta });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.FETCH_ACCOUNTS_CREATE_TICKET.ERROR, error });
    }
}
function* createAccount({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.accounts.create, payload);
        yield (0, effects_1.put)({ type: types_1.CREATE_ACCOUNT.SUCCESS, response });
        yield (0, effects_1.put)({ type: types_1.HIDE_MODAL.ACTION });
        helpers_1.default.UI.showSnackbar('Account created successfully');
    }
    catch (error) {
        const errorText = error.response.data.error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        logger_1.default.error(errorText, error.response || error);
        yield (0, effects_1.put)({ type: types_1.CREATE_ACCOUNT.ERROR, error });
    }
}
function* saveEditAccount({ payload, meta }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.accounts.updateUser, payload);
        yield (0, effects_1.put)({ type: types_1.SAVE_EDIT_ACCOUNT.SUCCESS, response, meta });
        yield (0, effects_1.put)({ type: types_1.HIDE_MODAL.ACTION });
        if (!payload.hideSnackbar)
            helpers_1.default.UI.showSnackbar('Account updated successfully');
    }
    catch (error) {
        let errorText = '';
        if (error.response)
            errorText = error.response.data.error;
        if (errorText.message)
            errorText = errorText.message;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        logger_1.default.error(errorText, error.response || error);
        yield (0, effects_1.put)({ type: types_1.SAVE_EDIT_ACCOUNT.ERROR, error });
    }
}
function* deleteAccount({ payload }) {
    try {
        yield (0, effects_1.put)({ type: types_1.DELETE_ACCOUNT.PENDING, payload });
        const response = yield (0, effects_1.call)(api_1.default.accounts.deleteAccount, payload);
        yield (0, effects_1.put)({ type: types_1.DELETE_ACCOUNT.SUCCESS, response, payload });
        if (response.disabled)
            helpers_1.default.UI.showSnackbar('Account is linked to existing tickets. Account Disabled');
        else
            helpers_1.default.UI.showSnackbar('Account deleted successfully');
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        logger_1.default.error(errorText, error.response || error);
        yield (0, effects_1.put)({ type: types_1.DELETE_ACCOUNT.ERROR, error });
    }
}
function* enableAccount({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.accounts.enableAccount, payload);
        yield (0, effects_1.put)({ type: types_1.ENABLE_ACCOUNT.SUCCESS, response, payload });
        helpers_1.default.UI.showSnackbar('Account has been enabled');
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        logger_1.default.error(errorText, error.response || error);
        yield (0, effects_1.put)({ type: types_1.ENABLE_ACCOUNT.ERROR, error });
    }
}
function* unloadThunk({ payload, meta }) {
    try {
        yield (0, effects_1.put)({ type: types_1.UNLOAD_ACCOUNTS.SUCCESS, payload, meta });
    }
    catch (error) {
        logger_1.default.error(error);
    }
}
function* saveProfile({ payload, meta }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.accounts.saveProfile, payload);
        yield (0, effects_1.put)({ type: types_1.SAVE_PROFILE.SUCCESS, response, meta });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.SAVE_PROFILE.ERROR, error });
    }
}
function* genMFA({ payload, meta }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.accounts.generateMFA, payload);
        yield (0, effects_1.put)({ type: types_1.GEN_MFA.SUCCESS, payload: response, meta });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.GEN_MFA.ERROR, error });
    }
}
function* watcher() {
    yield (0, effects_1.takeLatest)(types_1.CREATE_ACCOUNT.ACTION, createAccount);
    yield (0, effects_1.takeLatest)(types_1.FETCH_ACCOUNTS.ACTION, fetchAccounts);
    yield (0, effects_1.takeLatest)(types_1.FETCH_ACCOUNTS_CREATE_TICKET.ACTION, fetchAccountsCreateTicket);
    yield (0, effects_1.takeLatest)(types_1.SAVE_EDIT_ACCOUNT.ACTION, saveEditAccount);
    yield (0, effects_1.takeEvery)(types_1.DELETE_ACCOUNT.ACTION, deleteAccount);
    yield (0, effects_1.takeEvery)(types_1.ENABLE_ACCOUNT.ACTION, enableAccount);
    yield (0, effects_1.takeLatest)(types_1.UNLOAD_ACCOUNTS.ACTION, unloadThunk);
    yield (0, effects_1.takeLatest)(types_1.SAVE_PROFILE.ACTION, saveProfile);
    yield (0, effects_1.takeLatest)(types_1.GEN_MFA.ACTION, genMFA);
}
exports.default = watcher;
