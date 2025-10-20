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
 *  Updated:    3/30/19 1:00 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
Object.defineProperty(exports, "__esModule", { value: true });
const immutable_1 = require("immutable");
const redux_actions_1 = require("redux-actions");
const types_1 = require("actions/types");
const initialState = {
    groups: (0, immutable_1.List)([])
};
const reducer = (0, redux_actions_1.handleActions)({
    [types_1.FETCH_GROUPS.SUCCESS]: (state, action) => {
        const groups = (0, immutable_1.fromJS)(action.response.groups);
        return {
            ...state,
            groups: groups.sortBy(group => group.get('name'))
        };
    },
    [types_1.CREATE_GROUP.SUCCESS]: (state, action) => {
        const resGroup = action.response.group;
        const withInsertedGroup = state.groups.push((0, immutable_1.fromJS)(resGroup));
        return {
            ...state,
            groups: withInsertedGroup.sortBy(team => team.get('name'))
        };
    },
    [types_1.UPDATE_GROUP.SUCCESS]: (state, action) => {
        const resGroup = action.response.group;
        const groupIndex = state.groups.findIndex(g => {
            return g.get('_id') === resGroup._id;
        });
        return {
            ...state,
            groups: state.groups.set(groupIndex, (0, immutable_1.fromJS)(resGroup))
        };
    },
    [types_1.DELETE_GROUP.SUCCESS]: (state, action) => {
        const idx = state.groups.findIndex(g => {
            return g.get('_id') === action.payload._id;
        });
        return {
            ...state,
            groups: state.groups.delete(idx)
        };
    },
    [types_1.UNLOAD_GROUPS.SUCCESS]: state => {
        return {
            ...state,
            groups: state.groups.clear()
        };
    }
}, initialState);
exports.default = reducer;
