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
 *  Updated:    2/3/19 3:19 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchTicketTypes = exports.transferToThirdParty = exports.createTag = exports.tagsUpdateCurrentPage = exports.getTagsWithPage = exports.deletePriority = exports.updatePriority = exports.createPriority = exports.fetchPriorities = exports.deleteTicketType = exports.renameTicketType = exports.createTicketType = exports.ticketEvent = exports.unloadTickets = exports.deleteTicket = exports.ticketUpdated = exports.createTicket = exports.fetchTickets = void 0;
const redux_actions_1 = require("redux-actions");
const types_1 = require("actions/types");
exports.fetchTickets = (0, redux_actions_1.createAction)(types_1.FETCH_TICKETS.ACTION);
exports.createTicket = (0, redux_actions_1.createAction)(types_1.CREATE_TICKET.ACTION);
exports.ticketUpdated = (0, redux_actions_1.createAction)(types_1.TICKET_UPDATED.ACTION);
exports.deleteTicket = (0, redux_actions_1.createAction)(types_1.DELETE_TICKET.ACTION);
exports.unloadTickets = (0, redux_actions_1.createAction)(types_1.UNLOAD_TICKETS.ACTION, payload => payload, () => ({ thunk: true }));
exports.ticketEvent = (0, redux_actions_1.createAction)(types_1.TICKET_EVENT.ACTION);
exports.createTicketType = (0, redux_actions_1.createAction)(types_1.CREATE_TICKET_TYPE.ACTION, input => ({ name: input.name }));
exports.renameTicketType = (0, redux_actions_1.createAction)(types_1.RENAME_TICKET_TYPE.ACTION, input => ({ name: input.name }));
exports.deleteTicketType = (0, redux_actions_1.createAction)(types_1.DELETE_TICKET_TYPE.ACTION, (id, newTypeId) => ({ id, newTypeId }));
exports.fetchPriorities = (0, redux_actions_1.createAction)(types_1.FETCH_PRIORITIES.ACTION, payload => payload, () => ({ thunk: true }));
exports.createPriority = (0, redux_actions_1.createAction)(types_1.CREATE_PRIORITY.ACTION, ({ name, overdueIn, htmlColor }) => ({
    name,
    overdueIn,
    htmlColor
}));
exports.updatePriority = (0, redux_actions_1.createAction)(types_1.UPDATE_PRIORITY.ACTION, payload => payload, () => ({ thunk: true }));
exports.deletePriority = (0, redux_actions_1.createAction)(types_1.DELETE_PRIORITY.ACTION, ({ id, newPriority }) => ({ id, newPriority }));
exports.getTagsWithPage = (0, redux_actions_1.createAction)(types_1.GET_TAGS_WITH_PAGE.ACTION, ({ limit, page }) => ({ limit, page }));
exports.tagsUpdateCurrentPage = (0, redux_actions_1.createAction)(types_1.TAGS_UPDATE_CURRENT_PAGE.ACTION, currentPage => ({ currentPage }));
exports.createTag = (0, redux_actions_1.createAction)(types_1.CREATE_TAG.ACTION, ({ name, currentPage }) => ({ name, currentPage }));
exports.transferToThirdParty = (0, redux_actions_1.createAction)(types_1.TRANSFER_TO_THIRDPARTY.ACTION, ({ uid }) => ({ uid }));
exports.fetchTicketTypes = (0, redux_actions_1.createAction)(types_1.FETCH_TICKET_TYPES.ACTION);
