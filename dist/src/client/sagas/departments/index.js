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
 *  Updated:    3/30/19 12:38 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const effects_1 = require("redux-saga/effects");
const types_1 = require("actions/types");
const api_1 = __importDefault(require("../../api"));
const helpers_1 = __importDefault(require("lib/helpers"));
const logger_1 = __importDefault(require("../../logger"));
function* fetchDepartments({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.departments.get, payload);
        yield (0, effects_1.put)({ type: types_1.FETCH_DEPARTMENTS.SUCCESS, response });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        logger_1.default.error(errorText, error);
        yield (0, effects_1.put)({ type: types_1.FETCH_DEPARTMENTS.ERROR, error });
    }
}
function* createDepartment({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.departments.create, payload);
        yield (0, effects_1.put)({ type: types_1.CREATE_DEPARTMENT.SUCCESS, response });
        yield (0, effects_1.put)({ type: types_1.HIDE_MODAL });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.CREATE_DEPARTMENT.ERROR, error });
        logger_1.default.error(errorText, error);
    }
}
function* updateDepartment({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.departments.update, payload);
        yield (0, effects_1.put)({ type: types_1.UPDATE_DEPARTMENT.SUCCESS, response });
        yield (0, effects_1.put)({ type: types_1.HIDE_MODAL });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.UPDATE_DEPARTMENT.ERROR, error });
        logger_1.default.error(errorText, error);
    }
}
function* deleteDepartment({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.departments.delete, payload);
        yield (0, effects_1.put)({ type: types_1.DELETE_DEPARTMENT.SUCCESS, payload, response });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.DELETE_DEPARTMENT.ERROR, error });
        logger_1.default.error(errorText, error);
    }
}
function* unloadDepartments({ payload, meta }) {
    try {
        yield (0, effects_1.put)({ type: types_1.UNLOAD_DEPARTMENTS.SUCCESS, payload, meta });
    }
    catch (error) {
        logger_1.default.error(error);
    }
}
function* watcher() {
    yield (0, effects_1.takeLatest)(types_1.FETCH_DEPARTMENTS.ACTION, fetchDepartments);
    yield (0, effects_1.takeLatest)(types_1.CREATE_DEPARTMENT.ACTION, createDepartment);
    yield (0, effects_1.takeLatest)(types_1.UPDATE_DEPARTMENT.ACTION, updateDepartment);
    yield (0, effects_1.takeLatest)(types_1.DELETE_DEPARTMENT.ACTION, deleteDepartment);
    yield (0, effects_1.takeLatest)(types_1.UNLOAD_DEPARTMENTS.ACTION, unloadDepartments);
}
exports.default = watcher;
