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
 *  Updated:    3/30/19 1:02 AM
 *  Copyright (c) 2014-2019. All rights reserved.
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
function* fetchGroups({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.groups.get, payload);
        yield (0, effects_1.put)({ type: types_1.FETCH_GROUPS.SUCCESS, response });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.FETCH_GROUPS.ERROR, error });
        logger_1.default.error(errorText, error);
    }
}
function* createGroup({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.groups.create, payload);
        yield (0, effects_1.put)({ type: types_1.CREATE_GROUP.SUCCESS, response });
        yield (0, effects_1.put)({ type: types_1.HIDE_MODAL.ACTION });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.CREATE_GROUP.ERROR, error });
        logger_1.default.error(errorText, error);
    }
}
function* updateGroup({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.groups.update, payload);
        yield (0, effects_1.put)({ type: types_1.UPDATE_GROUP.SUCCESS, response });
        yield (0, effects_1.put)({ type: types_1.HIDE_MODAL.ACTION });
        helpers_1.default.UI.showSnackbar('Successfully updated group');
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.UPDATE_GROUP.ERROR, error });
        logger_1.default.error(errorText, error);
    }
}
function* deleteGroup({ payload, meta }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.groups.delete, payload);
        yield (0, effects_1.put)({ type: types_1.DELETE_GROUP.SUCCESS, payload, response, meta });
        helpers_1.default.UI.showSnackbar('Successfully delete group');
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.DELETE_GROUP.ERROR, error });
        logger_1.default.error(errorText, error);
    }
}
function* unloadThunk({ payload, meta }) {
    try {
        yield (0, effects_1.put)({ type: types_1.UNLOAD_GROUPS.SUCCESS, payload, meta });
    }
    catch (error) {
        logger_1.default.error(error);
    }
}
function* watcher() {
    yield (0, effects_1.takeLatest)(types_1.FETCH_GROUPS.ACTION, fetchGroups);
    yield (0, effects_1.takeLatest)(types_1.CREATE_GROUP.ACTION, createGroup);
    yield (0, effects_1.takeLatest)(types_1.UPDATE_GROUP.ACTION, updateGroup);
    yield (0, effects_1.takeLatest)(types_1.DELETE_GROUP.ACTION, deleteGroup);
    yield (0, effects_1.takeLatest)(types_1.UNLOAD_GROUPS.ACTION, unloadThunk);
}
exports.default = watcher;
