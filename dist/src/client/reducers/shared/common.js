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
 *  Updated:    2/10/19 1:07 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
Object.defineProperty(exports, "__esModule", { value: true });
const redux_actions_1 = require("redux-actions");
const immutable_1 = require("immutable");
const types_1 = require("actions/types");
const initialState = {
    loadingViewData: true,
    viewdata: (0, immutable_1.Map)({})
};
const commonReducer = (0, redux_actions_1.handleActions)({
    [types_1.FETCH_VIEWDATA.PENDING]: state => {
        return {
            ...state,
            loadingViewData: true
        };
    },
    [types_1.FETCH_VIEWDATA.SUCCESS]: (state, action) => {
        return {
            ...state,
            loadingViewData: false,
            viewdata: (0, immutable_1.fromJS)(action.payload.response.viewdata)
        };
    },
    [types_1.FETCH_VIEWDATA.ERROR]: state => {
        return {
            ...state,
            loadingViewData: true,
            viewdata: initialState.viewdata
        };
    }
}, initialState);
exports.default = commonReducer;
