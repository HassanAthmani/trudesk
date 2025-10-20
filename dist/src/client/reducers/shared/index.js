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
const immutable_1 = require("immutable");
const types_1 = require("actions/types");
const initialState = {
    sessionUser: null,
    mfa: (0, immutable_1.Map)({}),
    roles: (0, immutable_1.List)([]),
    roleOrder: (0, immutable_1.Map)({}),
    notice: null,
    loadingViewData: true,
    viewdata: (0, immutable_1.Map)({}),
    socket: null,
    socketInitialized: false
};
const sharedReducer = (0, redux_actions_1.handleActions)({
    [types_1.INIT_SOCKET.SUCCESS]: (state, action) => {
        if (state.socketInitialized)
            return {
                ...state
            };
        return {
            ...state,
            socket: action.payload.socket,
            socketInitialized: true
        };
    },
    [types_1.SET_SESSION_USER.SUCCESS]: (state, action) => {
        if (!action.payload || !action.payload.sessionUser)
            return { ...state };
        return {
            ...state,
            sessionUser: action.payload.sessionUser
        };
    },
    [types_1.GEN_MFA.SUCCESS]: (state, action) => {
        return {
            ...state,
            mfa: (0, immutable_1.fromJS)(action.payload)
        };
    },
    [types_1.SHOW_NOTICE]: (state, action) => {
        return {
            ...state,
            notice: (0, immutable_1.fromJS)(action.payload)
        };
    },
    [types_1.CLEAR_NOTICE]: state => {
        return {
            ...state,
            notice: null
        };
    },
    [types_1.FETCH_ROLES.SUCCESS]: (state, action) => {
        return {
            ...state,
            roles: (0, immutable_1.fromJS)(action.response.roles),
            roleOrder: (0, immutable_1.fromJS)(action.response.roleOrder)
        };
    },
    [types_1.UPDATE_ROLE_ORDER.SUCCESS]: (state, action) => {
        return {
            ...state,
            roleOrder: (0, immutable_1.fromJS)(action.response.roleOrder)
        };
    }
}, initialState);
exports.default = sharedReducer;
