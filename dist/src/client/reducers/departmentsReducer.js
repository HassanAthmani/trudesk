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
 *  Updated:    3/29/19 12:11 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
Object.defineProperty(exports, "__esModule", { value: true });
const immutable_1 = require("immutable");
const redux_actions_1 = require("redux-actions");
const types_1 = require("actions/types");
const initialState = {
    departments: (0, immutable_1.List)([])
};
const reducer = (0, redux_actions_1.handleActions)({
    [types_1.FETCH_DEPARTMENTS.SUCCESS]: (state, action) => {
        const departmentList = (0, immutable_1.fromJS)(action.response.departments);
        return {
            ...state,
            departments: departmentList.sortBy(d => d.get('normalized'))
        };
    },
    [types_1.CREATE_DEPARTMENT.SUCCESS]: (state, action) => {
        const department = (0, immutable_1.fromJS)(action.response.department);
        const withDepartment = state.departments.push(department);
        return {
            ...state,
            departments: withDepartment.sortBy(department => department.get('normalized'))
        };
    },
    [types_1.UPDATE_DEPARTMENT.SUCCESS]: (state, action) => {
        const department = action.response.department;
        const idx = state.departments.findIndex(d => {
            return d.get('_id') === department._id;
        });
        return {
            ...state,
            departments: state.departments.set(idx, (0, immutable_1.fromJS)(department))
        };
    },
    [types_1.DELETE_DEPARTMENT.SUCCESS]: (state, action) => {
        const idx = state.departments.findIndex(d => {
            return d.get('_id') === action.payload._id;
        });
        return {
            ...state,
            departments: state.departments.delete(idx)
        };
    },
    [types_1.UNLOAD_DEPARTMENTS.SUCCESS]: state => {
        return {
            ...state,
            departments: state.departments.clear()
        };
    }
}, initialState);
exports.default = reducer;
