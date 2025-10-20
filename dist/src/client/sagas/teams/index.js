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
 *  Updated:    3/14/19 12:21 AM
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
function* fetchTeams({ payload, meta }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.teams.getWithPage, payload);
        yield (0, effects_1.put)({ type: types_1.FETCH_TEAMS.SUCCESS, payload: { response, payload }, meta });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        logger_1.default.error(errorText, error);
        yield (0, effects_1.put)({ type: types_1.FETCH_TEAMS.ERROR, error });
    }
}
function* createTeam({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.teams.create, payload);
        yield (0, effects_1.put)({ type: types_1.CREATE_TEAM.SUCCESS, response });
        yield (0, effects_1.put)({ type: types_1.HIDE_MODAL.ACTION });
    }
    catch (error) {
        const errorText = error.response.data.error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.CREATE_TEAM.ERROR, error });
    }
}
function* updateTeam({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.teams.updateTeam, payload);
        yield (0, effects_1.put)({ type: types_1.SAVE_EDIT_TEAM.SUCCESS, response });
        yield (0, effects_1.put)({ type: types_1.HIDE_MODAL.ACTION });
    }
    catch (error) {
        const errorText = error.response.data.error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.SAVE_EDIT_TEAM.ERROR, error });
    }
}
function* deleteTeam({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.teams.deleteTeam, payload);
        yield (0, effects_1.put)({ type: types_1.DELETE_TEAM.SUCCESS, payload, response });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        logger_1.default.error(errorText, error);
        yield (0, effects_1.put)({ type: types_1.DELETE_TEAM.ERROR, error });
    }
}
function* unloadThunk({ payload, meta }) {
    try {
        yield (0, effects_1.put)({ type: types_1.UNLOAD_TEAMS.SUCCESS, payload, meta });
    }
    catch (error) {
        logger_1.default.error(error);
    }
}
function* watcher() {
    yield (0, effects_1.takeLatest)(types_1.FETCH_TEAMS.ACTION, fetchTeams);
    yield (0, effects_1.takeLatest)(types_1.CREATE_TEAM.ACTION, createTeam);
    yield (0, effects_1.takeLatest)(types_1.SAVE_EDIT_TEAM.ACTION, updateTeam);
    yield (0, effects_1.takeLatest)(types_1.DELETE_TEAM.ACTION, deleteTeam);
    yield (0, effects_1.takeLatest)(types_1.UNLOAD_TEAMS.ACTION, unloadThunk);
}
exports.default = watcher;
