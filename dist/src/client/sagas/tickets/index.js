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
 *  Updated:    2/3/19 11:58 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const effects_1 = require("redux-saga/effects");
const lodash_1 = require("lodash");
const logger_1 = __importDefault(require("../../logger"));
const api_1 = __importDefault(require("../../api"));
const types_1 = require("actions/types");
const helpers_1 = __importDefault(require("lib/helpers"));
const getSessionUser = state => state.shared.sessionUser;
function* fetchTickets({ payload }) {
    yield (0, effects_1.put)({ type: types_1.FETCH_TICKETS.PENDING, payload });
    try {
        let response = null;
        if (payload.type === 'search')
            response = yield (0, effects_1.call)(api_1.default.tickets.search, payload);
        else
            response = yield (0, effects_1.call)(api_1.default.tickets.getWithPage, payload);
        yield (0, effects_1.put)({ type: types_1.FETCH_TICKETS.SUCCESS, response });
    }
    catch (error) {
        if (error.code === 'ERR_CANCELED')
            return;
        const errorText = error.response ? error.response.data.error : error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.FETCH_TICKETS.ERROR, error });
        logger_1.default.error(errorText, error);
    }
}
function* createTicket({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.tickets.create, payload);
        const sessionUser = yield (0, effects_1.select)(getSessionUser);
        yield (0, effects_1.put)({ type: types_1.CREATE_TICKET.SUCCESS, response, sessionUser });
        yield (0, effects_1.put)({ type: types_1.HIDE_MODAL.ACTION });
    }
    catch (error) {
        if (error.code === 'ERR_CANCELED')
            return;
        const errorText = error.response.data.error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        logger_1.default.error(errorText, error.response);
        yield (0, effects_1.put)({ type: types_1.CREATE_TICKET.ERROR, error });
    }
}
function* deleteTicket({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.tickets.delete, payload);
        yield (0, effects_1.put)({ type: types_1.DELETE_TICKET.SUCCESS, payload, response });
    }
    catch (error) {
        if (error.code === 'ERR_CANCELED')
            return;
        const errorText = error.response ? error.response.data.error : error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.DELETE_TICKET.ERROR, error });
        logger_1.default.error(errorText, error);
    }
}
function* unloadThunk({ payload, meta }) {
    try {
        yield (0, effects_1.put)({ type: types_1.UNLOAD_TICKETS.SUCCESS, payload, meta });
    }
    catch (error) {
        logger_1.default.error(error);
    }
}
function* ticketUpdated({ payload }) {
    try {
        const sessionUser = yield (0, effects_1.select)(getSessionUser);
        yield (0, effects_1.put)({ type: types_1.TICKET_UPDATED.SUCCESS, payload, sessionUser });
    }
    catch (error) {
        logger_1.default.error(error);
    }
}
function* ticketEvent({ payload }) {
    try {
        const sessionUser = yield (0, effects_1.select)(getSessionUser);
        yield (0, effects_1.put)({ type: types_1.TICKET_EVENT.SUCCESS, payload, sessionUser });
    }
    catch (error) {
        logger_1.default.error(error);
    }
}
function* createTicketType({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.tickets.createTicketType, payload);
        yield (0, effects_1.put)({ type: types_1.CREATE_TICKET_TYPE.SUCCESS, response });
        yield (0, effects_1.put)({ type: types_1.HIDE_MODAL.ACTION });
        yield (0, effects_1.put)({ type: types_1.FETCH_SETTINGS.ACTION });
    }
    catch (error) {
        if (error.code === 'ERR_CANCELED')
            return;
        const errorText = error.response.data.error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        logger_1.default.error(errorText, error.response);
        yield (0, effects_1.put)({ type: types_1.CREATE_TICKET_TYPE.ERROR, error });
    }
}
function* deleteTicketType({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.tickets.deleteTicketType, payload);
        yield (0, effects_1.put)({ type: types_1.DELETE_TICKET_TYPE.SUCCESS, response });
        yield (0, effects_1.put)({ type: types_1.HIDE_MODAL.ACTION });
        yield (0, effects_1.put)({ type: types_1.FETCH_SETTINGS.ACTION });
    }
    catch (error) {
        if (error.code === 'ERR_CANCELED')
            return;
        const errorText = error.response.data.error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        logger_1.default.error(errorText, error.response);
        yield (0, effects_1.put)({ type: types_1.DELETE_TICKET_TYPE.ERROR, error });
    }
}
function* getTagsWithPage({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.tickets.getTagsWithPage, payload);
        yield (0, effects_1.put)({ type: types_1.GET_TAGS_WITH_PAGE.SUCCESS, response });
    }
    catch (error) {
        if (error.code === 'ERR_CANCELED')
            return;
        if (!error.response)
            return logger_1.default.error(error);
        const errorText = error.response.data.error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.GET_TAGS_WITH_PAGE.ERROR, error });
    }
}
function* fetchPriorities({ payload, meta }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.tickets.fetchPriorities, payload);
        yield (0, effects_1.put)({ type: types_1.FETCH_PRIORITIES.SUCCESS, response, meta });
    }
    catch (error) {
        if (error.code === 'ERR_CANCELED')
            return;
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.FETCH_PRIORITIES.ERROR, error });
    }
}
function* createPriority({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.tickets.createPriority, payload);
        yield (0, effects_1.put)({ type: types_1.CREATE_PRIORITY.SUCCESS, response });
        yield (0, effects_1.put)({ type: types_1.HIDE_MODAL.ACTION });
        yield (0, effects_1.put)({ type: types_1.FETCH_SETTINGS.ACTION });
    }
    catch (error) {
        if (error.code === 'ERR_CANCELED')
            return;
        const errorText = error.response.data.error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        logger_1.default.error(errorText, error.response);
        yield (0, effects_1.put)({ type: types_1.CREATE_PRIORITY.ERROR, error });
    }
}
function* updatePriority({ payload, meta }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.tickets.updatePriority, payload);
        yield (0, effects_1.put)({ type: types_1.UPDATE_PRIORITY.SUCCESS, response, meta });
        yield (0, effects_1.put)({ type: types_1.FETCH_SETTINGS.ACTION });
    }
    catch (error) {
        if (error.code === 'ERR_CANCELED')
            return;
        const errorText = error.response.data.error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.UPDATE_PRIORITY.ERROR, error });
    }
}
function* deletePriority({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.tickets.deletePriority, payload);
        yield (0, effects_1.put)({ type: types_1.DELETE_PRIORITY.SUCCESS, response });
        yield (0, effects_1.put)({ type: types_1.HIDE_MODAL.ACTION });
        yield (0, effects_1.put)({ type: types_1.FETCH_SETTINGS.ACTION });
    }
    catch (error) {
        if (error.code === 'ERR_CANCELED')
            return;
        const errorText = error.response.data.error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        logger_1.default.error(errorText, error.response);
        yield (0, effects_1.put)({ type: types_1.DELETE_PRIORITY.ERROR, error });
    }
}
function* createTag({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.tickets.createTag, { name: payload.name });
        yield (0, effects_1.put)({ type: types_1.CREATE_TAG.SUCCESS, response });
        yield (0, effects_1.put)({ type: types_1.HIDE_MODAL.ACTION });
        if (!(0, lodash_1.isUndefined)(payload.currentPage)) {
            yield (0, effects_1.put)({ type: types_1.GET_TAGS_WITH_PAGE.ACTION, payload: { limit: 16, page: payload.currentPage } });
        }
        helpers_1.default.UI.showSnackbar(`Tag ${payload.name} successfully created`);
    }
    catch (error) {
        if (error.code === 'ERR_CANCELED')
            return;
        if (!error.response)
            return logger_1.default.error(error);
        const errorText = error.response.data.error;
        helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        yield (0, effects_1.put)({ type: types_1.CREATE_TAG.ERROR, error });
    }
}
function* transferToThirdParty({ payload }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.tickets.transferToThirdParty, payload);
        yield (0, effects_1.put)({ type: types_1.TRANSFER_TO_THIRDPARTY.SUCCESS, response });
        helpers_1.default.UI.showSnackbar(`Ticket Transferred Successfully`, false);
    }
    catch (error) {
        if (error.code === 'ERR_CANCELED')
            return;
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.TRANSFER_TO_THIRDPARTY.ERROR, error });
    }
}
function* fetchTicketTypes({ payload }) {
    yield (0, effects_1.put)({ type: types_1.FETCH_TICKET_TYPES.PENDING });
    try {
        const response = yield (0, effects_1.call)(api_1.default.tickets.fetchTicketTypes, payload);
        yield (0, effects_1.put)({ type: types_1.FETCH_TICKET_TYPES.SUCCESS, response });
    }
    catch (error) {
        if (error.code === 'ERR_CANCELED')
            return;
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.FETCH_TICKET_TYPES.ERROR, error });
    }
}
function* watcher() {
    yield (0, effects_1.takeLatest)(types_1.FETCH_TICKETS.ACTION, fetchTickets);
    yield (0, effects_1.takeLatest)(types_1.CREATE_TICKET.ACTION, createTicket);
    yield (0, effects_1.takeEvery)(types_1.DELETE_TICKET.ACTION, deleteTicket);
    yield (0, effects_1.takeLatest)(types_1.UNLOAD_TICKETS.ACTION, unloadThunk);
    yield (0, effects_1.takeEvery)(types_1.TICKET_UPDATED.ACTION, ticketUpdated);
    yield (0, effects_1.takeEvery)(types_1.TICKET_EVENT.ACTION, ticketEvent);
    yield (0, effects_1.takeLatest)(types_1.CREATE_TICKET_TYPE.ACTION, createTicketType);
    yield (0, effects_1.takeLatest)(types_1.DELETE_TICKET_TYPE.ACTION, deleteTicketType);
    yield (0, effects_1.takeLatest)(types_1.FETCH_PRIORITIES.ACTION, fetchPriorities);
    yield (0, effects_1.takeLatest)(types_1.CREATE_PRIORITY.ACTION, createPriority);
    yield (0, effects_1.takeLatest)(types_1.UPDATE_PRIORITY.ACTION, updatePriority);
    yield (0, effects_1.takeLatest)(types_1.DELETE_PRIORITY.ACTION, deletePriority);
    yield (0, effects_1.takeLatest)(types_1.GET_TAGS_WITH_PAGE.ACTION, getTagsWithPage);
    yield (0, effects_1.takeLatest)(types_1.CREATE_TAG.ACTION, createTag);
    yield (0, effects_1.takeLatest)(types_1.TRANSFER_TO_THIRDPARTY.ACTION, transferToThirdParty);
    yield (0, effects_1.takeLatest)(types_1.FETCH_TICKET_TYPES.ACTION, fetchTicketTypes);
}
exports.default = watcher;
