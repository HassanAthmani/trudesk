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
 *  Updated:    2/6/19 12:54 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
Object.defineProperty(exports, "__esModule", { value: true });
const immutable_1 = require("immutable");
const redux_actions_1 = require("redux-actions");
const types_1 = require("actions/types");
const initialState = {
    loading: true,
    totalCount: 0,
    tags: (0, immutable_1.List)([]),
    currentPage: 0
};
const tagsReducer = (0, redux_actions_1.handleActions)({
    [types_1.GET_TAGS_WITH_PAGE.SUCCESS]: (state, action) => {
        if (!action.response.tags)
            return { ...state };
        return {
            ...state,
            loading: false,
            totalCount: action.response.count,
            tags: (0, immutable_1.fromJS)(action.response.tags)
        };
    },
    [types_1.GET_TAGS_WITH_PAGE.ERROR]: (state, action) => {
        return {
            ...state,
            loading: false
        };
    },
    [types_1.TAGS_UPDATE_CURRENT_PAGE]: (state, action) => {
        return {
            ...state,
            currentPage: action.payload.currentPage
        };
    }
}, initialState);
exports.default = tagsReducer;
