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
 *  Updated:    2/4/19 12:36 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchAboutStats = exports.fetchReleases = exports.fetchViewData = exports.fetchTheme = exports.updateRoleOrder = exports.fetchRoles = exports.clearNotice = exports.showNotice = exports.clearModal = exports.hideModal = exports.showModal = exports.setSessionUser = exports.updateSocket = exports.initSocket = void 0;
const redux_actions_1 = require("redux-actions");
const types_1 = require("actions/types");
exports.initSocket = (0, redux_actions_1.createAction)(types_1.INIT_SOCKET.ACTION, payload => payload, () => ({ thunk: true }));
exports.updateSocket = (0, redux_actions_1.createAction)(types_1.UPDATE_SOCKET.ACTION, payload => payload);
exports.setSessionUser = (0, redux_actions_1.createAction)(types_1.SET_SESSION_USER.ACTION);
exports.showModal = (0, redux_actions_1.createAction)(types_1.SHOW_MODAL.ACTION, (modalType, modalProps) => ({ modalType, modalProps }));
exports.hideModal = (0, redux_actions_1.createAction)(types_1.HIDE_MODAL.ACTION);
exports.clearModal = (0, redux_actions_1.createAction)(types_1.CLEAR_MODAL.ACTION);
exports.showNotice = (0, redux_actions_1.createAction)(types_1.SHOW_NOTICE.ACTION);
exports.clearNotice = (0, redux_actions_1.createAction)(types_1.CLEAR_NOTICE.ACTION);
exports.fetchRoles = (0, redux_actions_1.createAction)(types_1.FETCH_ROLES.ACTION);
exports.updateRoleOrder = (0, redux_actions_1.createAction)(types_1.UPDATE_ROLE_ORDER.ACTION);
exports.fetchTheme = (0, redux_actions_1.createAction)(types_1.FETCH_THEME.ACTION);
exports.fetchViewData = (0, redux_actions_1.createAction)(types_1.FETCH_VIEWDATA.ACTION, payload => payload, () => ({ thunk: true }));
exports.fetchReleases = (0, redux_actions_1.createAction)(types_1.FETCH_RELEASES.ACTION);
exports.fetchAboutStats = (0, redux_actions_1.createAction)(types_1.FETCH_ABOUT_STATS.ACTION);
