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
 *  Updated:    2/17/22 9:02 PM
 *  Copyright (c) 2014-2022. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const effects_1 = require("redux-saga/effects");
const types_1 = require("actions/types");
const api_1 = __importDefault(require("../../api"));
const logger_1 = __importDefault(require("../../logger"));
const helpers_1 = __importDefault(require("lib/helpers"));
function* fetchNotices({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.notices.get, payload);
        yield (0, effects_1.put)({ type: types_1.FETCH_NOTICES.SUCCESS, response });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.FETCH_NOTICES.ERROR, error });
        logger_1.default.error(errorText, error);
    }
}
function* createNotice({ payload, meta }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.notices.create, payload);
        yield (0, effects_1.put)({ type: types_1.CREATE_NOTICE.SUCCESS, response, meta });
        yield (0, effects_1.put)({ type: types_1.HIDE_MODAL.ACTION });
        helpers_1.default.UI.showSnackbar('Notice Created');
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.CREATE_NOTICE.ERROR, error });
    }
}
function* updateNotice({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.notices.update, payload);
        yield (0, effects_1.put)({ type: types_1.UPDATE_NOTICE.SUCCESS, response });
        yield (0, effects_1.put)({ type: types_1.HIDE_MODAL.ACTION });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.UPDATE_NOTICE.ERROR, error });
    }
}
function* deleteNotice({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.notices.delete, payload);
        yield (0, effects_1.put)({ type: types_1.DELETE_NOTICE.SUCCESS, payload, response });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.DELETE_NOTICE.ERROR, error });
    }
}
function* unloadThunk({ payload, meta }) {
    try {
        yield (0, effects_1.put)({ type: types_1.UNLOAD_NOTICES.SUCCESS, payload, meta });
    }
    catch (error) {
        logger_1.default.error(error);
    }
}
function* watch() {
    yield (0, effects_1.takeLatest)(types_1.CREATE_NOTICE.ACTION, createNotice);
    yield (0, effects_1.takeLatest)(types_1.FETCH_NOTICES.ACTION, fetchNotices);
    yield (0, effects_1.takeLatest)(types_1.UPDATE_NOTICE.ACTION, updateNotice);
    yield (0, effects_1.takeLatest)(types_1.DELETE_NOTICE.ACTION, deleteNotice);
    yield (0, effects_1.takeLatest)(types_1.UNLOAD_NOTICES.ACTION, unloadThunk);
}
exports.default = watch;
