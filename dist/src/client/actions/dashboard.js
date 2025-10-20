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
 *  Updated:    7/2/22 5:23 AM
 *  Copyright (c) 2014-2022. Trudesk Inc (Chris Brame) All rights reserved.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchDashboardOverdueTickets = exports.fetchDashboardTopTags = exports.fetchDashboardTopGroups = exports.fetchDashboardData = void 0;
const redux_actions_1 = require("redux-actions");
const types_1 = require("actions/types");
exports.fetchDashboardData = (0, redux_actions_1.createAction)(types_1.FETCH_DASHBOARD_DATA.ACTION, payload => payload, () => ({ thunk: true }));
exports.fetchDashboardTopGroups = (0, redux_actions_1.createAction)(types_1.FETCH_DASHBOARD_TOP_GROUPS.ACTION, payload => payload);
exports.fetchDashboardTopTags = (0, redux_actions_1.createAction)(types_1.FETCH_DASHBOARD_TOP_TAGS.ACTION, payload => payload);
exports.fetchDashboardOverdueTickets = (0, redux_actions_1.createAction)(types_1.FETCH_DASHBOARD_OVERDUE_TICKETS.ACTION);
