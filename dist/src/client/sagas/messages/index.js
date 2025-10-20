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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const effects_1 = require("redux-saga/effects");
const api_1 = __importDefault(require("../../api"));
const types_1 = require("actions/types");
const logger_1 = __importDefault(require("../../logger"));
const helpers_1 = __importDefault(require("lib/helpers"));
function* fetchConversations({ payload }) {
    yield (0, effects_1.put)({ type: types_1.FETCH_CONVERSATIONS.PENDING });
    try {
        const response = yield (0, effects_1.call)(api_1.default.messages.getConversations, payload);
        yield (0, effects_1.put)({ type: types_1.FETCH_CONVERSATIONS.SUCCESS, response });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.FETCH_CONVERSATIONS.ERROR, error });
    }
}
function* unloadConversations({ meta }) {
    try {
        yield (0, effects_1.put)({ type: types_1.UNLOAD_CONVERSATIONS.SUCCESS, meta });
    }
    catch (error) {
        logger_1.default.error(error);
        yield (0, effects_1.put)({ type: types_1.UNLOAD_CONVERSATIONS.ERROR, error });
    }
}
function* deleteConversation({ payload, meta }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.messages.deleteConversation, payload);
        yield (0, effects_1.put)({ type: types_1.DELETE_CONVERSATION.SUCCESS, response, meta });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.DELETE_CONVERSATION.ERROR, error });
    }
}
function* fetchSingleConversation({ payload, meta }) {
    yield (0, effects_1.put)({ type: types_1.FETCH_SINGLE_CONVERSATION.PENDING });
    try {
        const response = yield (0, effects_1.call)(api_1.default.messages.getSingleConversation, payload);
        yield (0, effects_1.put)({ type: types_1.FETCH_SINGLE_CONVERSATION.SUCCESS, response, meta });
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.FETCH_SINGLE_CONVERSATION.ERROR, error });
    }
}
function* unloadSingleConversation({ meta }) {
    try {
        yield (0, effects_1.put)({ type: types_1.UNLOAD_SINGLE_CONVERSATION.SUCCESS, meta });
    }
    catch (error) {
        logger_1.default.error(error);
        yield (0, effects_1.put)({ type: types_1.UNLOAD_SINGLE_CONVERSATION.ERROR, error });
    }
}
function* onReceiveMessage({ payload, meta }) {
    try {
        const state = yield (0, effects_1.select)(r => r.messagesState);
        // let's try to find the conversation index
        const idx = state.conversations.findIndex(c => c.get('_id').toString() === payload.message.conversation.toString());
        if (idx === -1) {
            // Not found so we need to update the conversation list
            yield (0, effects_1.putResolve)({ type: types_1.FETCH_CONVERSATIONS.ACTION, meta });
        }
        else {
            yield (0, effects_1.putResolve)({ type: types_1.MESSAGES_UI_RECEIVE.SUCCESS, payload, meta });
        }
    }
    catch (error) {
        yield (0, effects_1.put)({ type: types_1.MESSAGES_UI_RECEIVE.ERROR, error });
    }
}
function* sendMessage({ payload, meta }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.messages.send, payload);
        yield (0, effects_1.put)({ type: types_1.MESSAGES_SEND.SUCCESS, payload: response, response, meta });
    }
    catch (error) {
        logger_1.default.error(error);
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.MESSAGES_SEND.ERROR, error });
    }
}
function* watcher() {
    yield (0, effects_1.takeLatest)(types_1.FETCH_CONVERSATIONS.ACTION, fetchConversations);
    yield (0, effects_1.takeLatest)(types_1.UNLOAD_CONVERSATIONS.ACTION, unloadConversations);
    yield (0, effects_1.takeLatest)(types_1.DELETE_CONVERSATION.ACTION, deleteConversation);
    yield (0, effects_1.takeLatest)(types_1.FETCH_SINGLE_CONVERSATION.ACTION, fetchSingleConversation);
    yield (0, effects_1.takeLatest)(types_1.UNLOAD_SINGLE_CONVERSATION.ACTION, unloadSingleConversation);
    yield (0, effects_1.takeEvery)(types_1.MESSAGES_UI_RECEIVE.ACTION, onReceiveMessage);
    yield (0, effects_1.takeEvery)(types_1.MESSAGES_SEND.ACTION, sendMessage);
}
exports.default = watcher;
