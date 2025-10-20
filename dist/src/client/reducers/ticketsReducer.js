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
 *  Updated:    4/1/19 2:02 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const immutable_1 = require("immutable");
const redux_actions_1 = require("redux-actions");
const isUndefined_1 = __importDefault(require("lodash/isUndefined"));
const types_1 = require("actions/types");
const initialState = {
    tickets: (0, immutable_1.List)([]),
    loadingTicketTypes: false,
    types: (0, immutable_1.List)([]),
    priorities: (0, immutable_1.List)([]),
    totalCount: '',
    viewType: 'active',
    loading: false,
    nextPage: 1,
    prevPage: 0
};
// Util function until custom views are finished
function hasInView(view, status, assignee, userId, userGroupIds, groupId) {
    let hasView = false;
    let hasGroup = false;
    switch (view) {
        case 'filter':
            hasView = true;
            break;
        case 'all':
            hasView = [0, 1, 2, 3].indexOf(status) !== -1;
            break;
        case 'active':
            hasView = [0, 1, 2].indexOf(status) !== -1;
            break;
        case 'assigned':
            hasView = assignee === userId;
            break;
        case 'unassigned':
            hasView = (0, isUndefined_1.default)(assignee);
            break;
        case 'new':
            hasView = status === 0;
            break;
        case 'open':
            hasView = status === 1;
            break;
        case 'pending':
            hasView = status === 2;
            break;
        case 'closed':
            hasView = status === 3;
            break;
        default:
            hasView = false;
    }
    if ((0, isUndefined_1.default)(userGroupIds) || (0, isUndefined_1.default)(groupId))
        hasGroup = false;
    else
        hasGroup = userGroupIds.indexOf(groupId) !== -1;
    return hasGroup && hasView;
}
const reducer = (0, redux_actions_1.handleActions)({
    [types_1.FETCH_TICKETS.PENDING]: (state, action) => {
        return {
            ...state,
            viewType: action.payload.type,
            loading: true
        };
    },
    [types_1.FETCH_TICKETS.SUCCESS]: (state, action) => {
        return {
            ...state,
            tickets: (0, immutable_1.fromJS)(action.response.tickets || []),
            prevPage: (0, immutable_1.fromJS)(action.response.prevPage),
            nextPage: (0, immutable_1.fromJS)(action.response.nextPage),
            totalCount: action.response.totalCount
                ? (0, immutable_1.fromJS)(action.response.totalCount.toString())
                : action.response.tickets.length.toString(),
            loading: false
        };
    },
    [types_1.FETCH_TICKETS.ERROR]: state => {
        return {
            ...state,
            loading: false
        };
    },
    [types_1.CREATE_TICKET.SUCCESS]: state => {
        // This is handle with a socket.io event...
        return { ...state };
    },
    [types_1.DELETE_TICKET.SUCCESS]: (state, action) => {
        const idx = state.tickets.findIndex(ticket => {
            return ticket.get('_id').toString() === action.payload.id.toString();
        });
        if (idx === -1)
            return { ...state };
        return {
            ...state,
            tickets: state.tickets.delete(idx)
        };
    },
    [types_1.TICKET_EVENT.SUCCESS]: (state, action) => {
        const type = action.payload.type;
        switch (type) {
            case 'created': {
                const ticket = action.payload.data;
                return {
                    ...state,
                    tickets: state.tickets.insert(0, (0, immutable_1.fromJS)(ticket))
                };
            }
            case 'deleted': {
                const id = action.payload.data;
                const idx = state.tickets.findIndex(ticket => {
                    return ticket.get('_id').toString() === id.toString();
                });
                if (idx === -1)
                    return { ...state };
                return {
                    ...state,
                    tickets: state.tickets.delete(idx)
                };
            }
            default:
                return {
                    ...state
                };
        }
    },
    [types_1.TICKET_UPDATED.SUCCESS]: (state, action) => {
        const ticket = action.payload.ticket;
        const userGroupIds = action.sessionUser.groups;
        const idx = state.tickets.findIndex(t => {
            return t.get('_id') === ticket._id;
        });
        const inView = hasInView(state.viewType, ticket.status, ticket.assignee ? ticket.assignee._id : undefined, action.sessionUser._id, userGroupIds, ticket.group._id);
        if (!inView && idx !== -1) {
            return {
                ...state,
                tickets: state.tickets.delete(idx)
            };
        }
        if (!inView)
            return { ...state };
        if (idx === -1) {
            const withTicket = state.tickets.push((0, immutable_1.fromJS)(ticket));
            return {
                ...state,
                tickets: withTicket.sortBy(t => -t.get('uid'))
            };
        }
        return {
            ...state,
            tickets: state.tickets.set(idx, (0, immutable_1.fromJS)(ticket))
        };
    },
    [types_1.UNLOAD_TICKETS.SUCCESS]: state => {
        return {
            ...state,
            tickets: state.tickets.clear(),
            loading: false
        };
    },
    [types_1.FETCH_TICKET_TYPES.PENDING]: state => {
        return {
            ...state,
            loadingTicketTypes: true
        };
    },
    [types_1.FETCH_TICKET_TYPES.SUCCESS]: (state, action) => {
        return {
            ...state,
            loadingTicketTypes: false,
            types: (0, immutable_1.fromJS)(action.response.ticketTypes),
            priorities: (0, immutable_1.fromJS)(action.response.priorities)
        };
    },
    [types_1.FETCH_PRIORITIES.SUCCESS]: (state, action) => {
        return {
            ...state,
            priorities: (0, immutable_1.fromJS)(action.response.priorities)
        };
    }
}, initialState);
exports.default = reducer;
