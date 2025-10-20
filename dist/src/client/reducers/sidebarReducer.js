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
 *  Updated:    1/20/19 4:46 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
Object.defineProperty(exports, "__esModule", { value: true });
const redux_actions_1 = require("redux-actions");
const types_1 = require("../actions/types");
const initialState = {
    activeItem: '',
    activeSubItem: '',
    plugins: null
};
const sidebarReducer = (0, redux_actions_1.handleActions)({
    [types_1.NAV_CHANGE]: (state, action) => ({
        activeItem: action.payload.activeItem,
        activeSubItem: action.payload.activeSubItem,
        plugins: null
    })
}, initialState);
exports.default = sidebarReducer;
