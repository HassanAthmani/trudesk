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
 *  Updated:    3/14/19 12:26 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
Object.defineProperty(exports, "__esModule", { value: true });
const immutable_1 = require("immutable");
const redux_actions_1 = require("redux-actions");
const types_1 = require("actions/types");
const initialState = {
    teams: (0, immutable_1.List)([])
};
const reducer = (0, redux_actions_1.handleActions)({
    [types_1.FETCH_TEAMS.SUCCESS]: (state, action) => {
        return {
            ...state,
            teams: (0, immutable_1.fromJS)(action.payload.response.teams)
        };
    },
    [types_1.CREATE_TEAM.SUCCESS]: (state, action) => {
        const resTeam = action.response.team;
        const withInsertedTeam = state.teams.push((0, immutable_1.fromJS)(resTeam));
        return {
            ...state,
            teams: withInsertedTeam.sortBy(team => team.get('name'))
        };
    },
    [types_1.SAVE_EDIT_TEAM.SUCCESS]: (state, action) => {
        const resTeam = action.response.team;
        const teamIndex = state.teams.findIndex(t => {
            return t.get('_id') === resTeam._id;
        });
        return {
            ...state,
            teams: state.teams.set(teamIndex, (0, immutable_1.fromJS)(resTeam))
        };
    },
    [types_1.DELETE_TEAM.SUCCESS]: (state, action) => {
        const idx = state.teams.findIndex(t => {
            return t.get('_id') === action.payload._id;
        });
        return {
            ...state,
            teams: state.teams.delete(idx)
        };
    },
    [types_1.UNLOAD_TEAMS.SUCCESS]: state => {
        return {
            ...state,
            teams: state.teams.clear()
        };
    }
}, initialState);
exports.default = reducer;
