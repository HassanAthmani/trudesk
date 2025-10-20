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
 *  Updated:    3/12/19 11:32 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.unloadTeams = exports.deleteTeam = exports.saveEditTeam = exports.createTeam = exports.fetchTeams = void 0;
const redux_actions_1 = require("redux-actions");
const types_1 = require("actions/types");
exports.fetchTeams = (0, redux_actions_1.createAction)(types_1.FETCH_TEAMS.ACTION, payload => payload, () => ({ thunk: true }));
exports.createTeam = (0, redux_actions_1.createAction)(types_1.CREATE_TEAM.ACTION);
exports.saveEditTeam = (0, redux_actions_1.createAction)(types_1.SAVE_EDIT_TEAM.ACTION);
exports.deleteTeam = (0, redux_actions_1.createAction)(types_1.DELETE_TEAM.ACTION);
exports.unloadTeams = (0, redux_actions_1.createAction)(types_1.UNLOAD_TEAMS.ACTION, payload => payload, () => ({ thunk: true }));
