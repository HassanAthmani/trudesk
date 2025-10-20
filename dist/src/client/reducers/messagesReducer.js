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
    conversations: (0, immutable_1.List)([]),
    loadingSingleConversation: false,
    currentConversation: null,
    loadingChatWindowConversation: (0, immutable_1.Map)({}),
    chatWindowConversations: (0, immutable_1.Map)({})
};
const reducer = (0, redux_actions_1.handleActions)({
    [types_1.FETCH_CONVERSATIONS.PENDING]: state => {
        return {
            ...state,
            loading: true
        };
    },
    [types_1.FETCH_CONVERSATIONS.SUCCESS]: (state, action) => {
        return {
            ...state,
            loading: false,
            conversations: (0, immutable_1.fromJS)(action.response.conversations)
        };
    },
    [types_1.DELETE_CONVERSATION.SUCCESS]: (state, action) => {
        if (!action.response.conversation)
            return { ...state };
        const conversation = action.response.conversation;
        const idx = state.conversations.findIndex(i => i.get('_id').toString() === conversation._id.toString());
        if (idx === -1)
            return { ...state };
        return {
            ...state,
            conversations: state.conversations.delete(idx)
        };
    },
    [types_1.UNLOAD_CONVERSATIONS.SUCCESS]: state => {
        return {
            ...state,
            conversations: initialState.conversations
        };
    },
    [types_1.FETCH_SINGLE_CONVERSATION.PENDING]: state => {
        return {
            ...state,
            loadingSingleConversation: true
        };
    },
    [types_1.FETCH_SINGLE_CONVERSATION.SUCCESS]: (state, action) => {
        return {
            ...state,
            loadingSingleConversation: false,
            currentConversation: (0, immutable_1.fromJS)(action.response.conversation)
        };
    },
    [types_1.SET_CURRENT_CONVERSATION.SUCCESS]: (state, action) => {
        const conversation = action.payload.conversation;
        console.log(conversation);
        if (!conversation)
            return { ...state };
        return {
            ...state,
            loadingSingleConversation: false,
            currentConversation: (0, immutable_1.fromJS)(conversation)
        };
    },
    [types_1.UNLOAD_SINGLE_CONVERSATION.SUCCESS]: state => {
        return {
            ...state,
            currentConversation: null
        };
    },
    [types_1.MESSAGES_SEND.SUCCESS]: (state, action) => {
        return { ...state };
    },
    [types_1.MESSAGES_UI_RECEIVE.SUCCESS]: (state, action) => {
        const message = (0, immutable_1.fromJS)(action.payload.message);
        const isOwner = action.payload.isOwner;
        let conversation = state.conversations.find(c => c.get('_id').toString() === message.get('conversation').toString());
        const index = state.conversations.indexOf(conversation);
        if (index === -1) {
            return {
                ...state
            };
        }
        conversation = conversation.set('recentMessage', `${isOwner ? 'You' : message.get('owner').get('fullname')}: ${message.get('body')}`);
        conversation = conversation.set('updatedAt', message.get('createdAt'));
        if (!state.currentConversation ||
            state.currentConversation.get('_id').toString() !== message.get('conversation').toString()) {
            return {
                ...state,
                conversations: state.conversations.set(index, conversation)
            };
        }
        const newMessageList = state.currentConversation.get('messages').push(message);
        return {
            ...state,
            conversations: state.conversations.set(index, conversation),
            currentConversation: state.currentConversation.set('messages', newMessageList)
        };
    }
}, initialState);
exports.default = reducer;
