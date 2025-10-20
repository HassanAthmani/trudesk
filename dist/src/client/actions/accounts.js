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
 *  Updated:    2/24/19 2:46 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.genMFA = exports.saveProfile = exports.unloadAccounts = exports.enableAccount = exports.deleteAccount = exports.saveEditAccount = exports.createAccount = exports.fetchAccountsCreateTicket = exports.fetchAccounts = void 0;
const redux_actions_1 = require("redux-actions");
const types_1 = require("actions/types");
exports.fetchAccounts = (0, redux_actions_1.createAction)(types_1.FETCH_ACCOUNTS.ACTION, payload => payload, () => ({ thunk: true }));
exports.fetchAccountsCreateTicket = (0, redux_actions_1.createAction)(types_1.FETCH_ACCOUNTS_CREATE_TICKET.ACTION, payload => payload, () => ({ thunk: true }));
exports.createAccount = (0, redux_actions_1.createAction)(types_1.CREATE_ACCOUNT.ACTION);
exports.saveEditAccount = (0, redux_actions_1.createAction)(types_1.SAVE_EDIT_ACCOUNT.ACTION, payload => payload, () => ({ thunk: true }));
exports.deleteAccount = (0, redux_actions_1.createAction)(types_1.DELETE_ACCOUNT.ACTION);
exports.enableAccount = (0, redux_actions_1.createAction)(types_1.ENABLE_ACCOUNT.ACTION);
exports.unloadAccounts = (0, redux_actions_1.createAction)(types_1.UNLOAD_ACCOUNTS.ACTION, payload => payload, () => ({ thunk: true }));
exports.saveProfile = (0, redux_actions_1.createAction)(types_1.SAVE_PROFILE.ACTION, payload => payload, () => ({ thunk: true }));
exports.genMFA = (0, redux_actions_1.createAction)(types_1.GEN_MFA.ACTION, payload => payload, () => ({ thunk: true }));
