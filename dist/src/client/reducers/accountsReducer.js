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
 *  Updated:    2/24/19 7:39 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
Object.defineProperty(exports, "__esModule", { value: true });
const immutable_1 = require("immutable");
const redux_actions_1 = require("redux-actions");
const types_1 = require("actions/types");
const initialState = {
    accounts: (0, immutable_1.List)([]),
    type: 'customers',
    loading: false,
    accountsCreateTicket: (0, immutable_1.List)([]),
    createTicketLoading: false
};
const reducer = (0, redux_actions_1.handleActions)({
    [types_1.FETCH_ACCOUNTS.PENDING]: state => {
        return {
            ...state,
            loading: true
        };
    },
    [types_1.FETCH_ACCOUNTS.SUCCESS]: (state, action) => {
        const arr = state.accounts.toArray();
        action.payload.response.accounts.forEach(i => {
            arr.push(i);
        });
        return {
            ...state,
            accounts: (0, immutable_1.fromJS)(arr),
            type: action.payload.payload && action.payload.payload.type ? action.payload.payload.type : 'customers',
            loading: false
        };
    },
    [types_1.FETCH_ACCOUNTS_CREATE_TICKET.PENDING]: state => {
        return {
            ...state,
            createTicketLoading: true
        };
    },
    [types_1.FETCH_ACCOUNTS_CREATE_TICKET.SUCCESS]: (state, action) => {
        const arr = state.accountsCreateTicket.toArray();
        action.payload.response.accounts.forEach(i => {
            arr.push(i);
        });
        return {
            ...state,
            accountsCreateTicket: (0, immutable_1.fromJS)(arr),
            createTicketLoading: false
        };
    },
    [types_1.CREATE_ACCOUNT.SUCCESS]: (state, action) => {
        const resAccount = action.response.account;
        if (!resAccount.role.isAgent && !resAccount.role.isAdmin && state.type !== 'customers')
            return { ...state };
        if (resAccount.role.isAgent || (resAccount.role.isAdmin && state.type === 'customers'))
            return { ...state };
        if (resAccount.role.isAdmin && !resAccount.role.isAgent && state.type === 'agents')
            return { ...state };
        if (resAccount.role.isAgent && !resAccount.role.isAdmin && state.type === 'admins')
            return { ...state };
        const insertedAccount = state.accounts.push((0, immutable_1.fromJS)(resAccount));
        return {
            ...state,
            accounts: insertedAccount.sortBy(account => account.get('fullname'))
        };
    },
    [types_1.SAVE_EDIT_ACCOUNT.SUCCESS]: (state, action) => {
        const resUser = action.response.user;
        const accountIndex = state.accounts.findIndex(u => {
            return u.get('_id') === resUser._id;
        });
        const customer = !resUser.role.isAdmin && !resUser.role.isAgent;
        let accounts = null;
        if ((state.type === 'agents' || state.type === 'admins') && !customer)
            accounts = state.accounts.set(accountIndex, (0, immutable_1.fromJS)(resUser));
        else if ((state.type === 'agents' || state.type === 'admins') && customer)
            accounts = state.accounts.remove(accountIndex);
        else if (state.type === 'customers' && !customer)
            accounts = state.accounts.remove(accountIndex);
        else if (state.type === 'customers' && customer)
            accounts = state.accounts.set(accountIndex, (0, immutable_1.fromJS)(resUser));
        return {
            ...state,
            accounts
        };
    },
    [types_1.DELETE_ACCOUNT.PENDING]: (state, action) => {
        const accountIndex = state.accounts.findIndex(u => {
            return u.get('username') === action.payload.username;
        });
        return {
            ...state,
            accounts: state.accounts.setIn([accountIndex, 'loading'], true)
        };
    },
    [types_1.DELETE_ACCOUNT.SUCCESS]: (state, action) => {
        const isDisabled = action.response.disabled;
        const accountIndex = state.accounts.findIndex(u => {
            return u.get('username') === action.payload.username;
        });
        let withDisabled;
        withDisabled = state.accounts.setIn([accountIndex, 'deleted'], isDisabled);
        withDisabled = withDisabled.setIn([accountIndex, 'loading'], false);
        if (!isDisabled)
            withDisabled = state.accounts.delete(accountIndex);
        return {
            ...state,
            accounts: withDisabled
        };
    },
    [types_1.ENABLE_ACCOUNT.SUCCESS]: (state, action) => {
        const accountIndex = state.accounts.findIndex(u => {
            return u.get('username') === action.payload.username;
        });
        return {
            ...state,
            accounts: state.accounts.setIn([accountIndex, 'deleted'], false)
        };
    },
    [types_1.UNLOAD_ACCOUNTS.SUCCESS]: state => {
        return {
            ...state,
            accounts: state.accounts.clear()
        };
    }
}, initialState);
exports.default = reducer;
