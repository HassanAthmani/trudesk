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
 *  Updated:    7/1/22 12:16 AM
 *  Copyright (c) 2014-2022. Trudesk, Inc (Chris Brame) All rights reserved.
 */
Object.defineProperty(exports, "__esModule", { value: true });
const immutable_1 = require("immutable");
const redux_actions_1 = require("redux-actions");
const lodash_1 = require("lodash");
const types_1 = require("actions/types");
const initialState = {
    loading: false,
    ticketBreakdownData: (0, immutable_1.List)([]),
    mostActiveTicket: null,
    mostAssignee: null,
    mostCommenter: null,
    mostRequester: null,
    ticketAvg: null,
    ticketCount: 0,
    closedCount: 0,
    loadingTopGroups: false,
    topGroups: (0, immutable_1.List)([]),
    loadingTopTags: false,
    topTags: (0, immutable_1.List)([]),
    loadingOverdueTickets: false,
    overdueTickets: (0, immutable_1.List)([])
};
const reducer = (0, redux_actions_1.handleActions)({
    [types_1.FETCH_DASHBOARD_DATA.PENDING]: state => {
        return {
            ...state,
            loading: true
        };
    },
    [types_1.FETCH_DASHBOARD_DATA.SUCCESS]: (state, action) => {
        return {
            ...state,
            loading: false,
            ticketBreakdownData: (0, immutable_1.fromJS)(action.response.graphData),
            mostActiveTicket: (0, immutable_1.fromJS)(action.response.mostActiveTicket),
            mostCommenter: (0, immutable_1.fromJS)(action.response.mostCommenter),
            mostRequester: (0, immutable_1.fromJS)(action.response.mostRequester),
            mostAssignee: (0, immutable_1.fromJS)(action.response.mostAssignee),
            ticketAvg: (0, immutable_1.fromJS)(action.response.avgResponse),
            ticketCount: action.response.count,
            closedCount: action.response.closedCount
        };
    },
    [types_1.FETCH_DASHBOARD_TOP_GROUPS.PENDING]: state => {
        return {
            ...state,
            loadingTopGroups: true
        };
    },
    [types_1.FETCH_DASHBOARD_TOP_GROUPS.SUCCESS]: (state, action) => {
        const items = action.response.groups;
        let top5 = (0, lodash_1.sortBy)(items, i => i.count)
            .reverse()
            .slice(0, 5);
        top5 = (0, lodash_1.map)(top5, v => [v.name, v.count]);
        return {
            ...state,
            loadingTopGroups: false,
            topGroups: (0, immutable_1.fromJS)(top5)
        };
    },
    [types_1.FETCH_DASHBOARD_TOP_TAGS.PENDING]: state => {
        return {
            ...state,
            loadingTopTags: true
        };
    },
    [types_1.FETCH_DASHBOARD_TOP_TAGS.SUCCESS]: (state, action) => {
        const items = action.response.tags;
        const topTags = (0, lodash_1.map)(items, (v, k) => [k, v]);
        return {
            ...state,
            loadingTopTags: false,
            topTags: (0, immutable_1.fromJS)(topTags)
        };
    },
    [types_1.FETCH_DASHBOARD_OVERDUE_TICKETS.PENDING]: state => {
        return {
            ...state,
            loadingOverdueTickets: true
        };
    },
    [types_1.FETCH_DASHBOARD_OVERDUE_TICKETS.SUCCESS]: (state, action) => {
        if (action.response.success && action.response.error) {
            return { ...state, loadingOverdueTickets: false, overdueTickets: initialState.overdueTickets };
        }
        return {
            ...state,
            loadingOverdueTickets: false,
            overdueTickets: (0, immutable_1.fromJS)(action.response.tickets)
        };
    }
}, initialState);
exports.default = reducer;
