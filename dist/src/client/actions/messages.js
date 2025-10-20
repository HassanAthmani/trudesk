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
exports.receiveMessage = exports.sendMessage = exports.setCurrentConversation = exports.deleteConversation = exports.unloadSingleConversation = exports.fetchSingleConversation = exports.unloadConversations = exports.fetchConversations = void 0;
const redux_actions_1 = require("redux-actions");
const types_1 = require("actions/types");
exports.fetchConversations = (0, redux_actions_1.createAction)(types_1.FETCH_CONVERSATIONS.ACTION, payload => payload, () => ({ thunk: true }));
exports.unloadConversations = (0, redux_actions_1.createAction)(types_1.UNLOAD_CONVERSATIONS.ACTION, () => { }, () => ({ thunk: true }));
exports.fetchSingleConversation = (0, redux_actions_1.createAction)(types_1.FETCH_SINGLE_CONVERSATION.ACTION, payload => payload, () => ({ thunk: true }));
exports.unloadSingleConversation = (0, redux_actions_1.createAction)(types_1.UNLOAD_SINGLE_CONVERSATION.ACTION, () => { }, () => ({ thunk: true }));
exports.deleteConversation = (0, redux_actions_1.createAction)(types_1.DELETE_CONVERSATION.ACTION, payload => payload, () => ({ thunk: true }));
exports.setCurrentConversation = (0, redux_actions_1.createAction)(types_1.SET_CURRENT_CONVERSATION.SUCCESS, payload => payload, () => ({ thunk: true }));
exports.sendMessage = (0, redux_actions_1.createAction)(types_1.MESSAGES_SEND.ACTION, payload => payload, () => ({ thunk: true }));
exports.receiveMessage = (0, redux_actions_1.createAction)(types_1.MESSAGES_UI_RECEIVE.ACTION, payload => payload, () => ({ thunk: true }));
