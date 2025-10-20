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
 *  Updated:    1/20/19 4:46 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const lodash_1 = require("lodash");
const immutable_1 = require("immutable");
const redux_actions_1 = require("redux-actions");
const types_1 = require("actions/types");
const helpers_1 = __importDefault(require("lib/helpers"));
const initialState = {
    loaded: false,
    settings: (0, immutable_1.Map)({}),
    hasMongoDBTools: false,
    backingup: false,
    backups: (0, immutable_1.List)([]),
    deletedTicketsCount: 0,
    allDeletedTickets: (0, immutable_1.List)([]),
    deletedTickets: (0, immutable_1.List)([])
};
const settingsReducer = (0, redux_actions_1.handleActions)({
    [types_1.FETCH_SETTINGS.SUCCESS]: (state, action) => {
        return {
            ...state,
            settings: (0, immutable_1.fromJS)(action.response.settings),
            loaded: true
        };
    },
    [types_1.UPDATE_SETTING.SUCCESS]: (state, action) => {
        const updatedSetting = (0, lodash_1.find)(action.response.updatedSettings, { name: action.payload.name });
        return {
            ...state,
            loaded: state.loaded,
            settings: state.settings.setIn(['settings', action.payload.stateName], updatedSetting)
        };
    },
    [types_1.UPDATE_SETTING.ERROR]: (state, action) => {
        helpers_1.default.UI.showSnackbar('Error: ' + action.error, true);
        return {
            ...state,
            loaded: state.loaded,
            settings: state.settings
        };
    },
    [types_1.UPDATE_MULTIPLE_SETTINGS.SUCCESS]: state => {
        return {
            ...state,
            loaded: state.loaded,
            settings: state.settings
        };
    },
    [types_1.FETCH_MONGODB_TOOLS.SUCCESS]: (state, action) => {
        return {
            ...state,
            hasMongoDBTools: action.response.success
        };
    },
    [types_1.FETCH_BACKUPS.SUCCESS]: (state, action) => {
        return {
            ...state,
            backups: (0, immutable_1.fromJS)(action.response.files)
        };
    },
    [types_1.BACKUP_NOW.PENDING]: state => {
        return {
            ...state,
            backingup: true
        };
    },
    [types_1.BACKUP_NOW.SUCCESS]: state => {
        return {
            ...state,
            backingup: false
        };
    },
    [types_1.BACKUP_NOW.ERROR]: state => {
        return {
            ...state,
            backingup: false
        };
    },
    [types_1.FETCH_DELETED_TICKETS.SUCCESS]: (state, action) => {
        return {
            ...state,
            deletedTicketsCount: action.response.deletedTickets.length,
            allDeletedTickets: (0, immutable_1.fromJS)(action.response.deletedTickets),
            deletedTickets: (0, immutable_1.fromJS)(action.response.deletedTickets.slice(0, 15))
        };
    },
    [types_1.RESTORE_DELETED_TICKET.SUCCESS]: (state, action) => {
        const deletedIdx = state.deletedTickets.findIndex(i => {
            return i.get('_id') === action.payload._id;
        });
        const allDeletedIdx = state.allDeletedTickets.findIndex(i => {
            return i.get('_id') === action.payload._id;
        });
        return {
            ...state,
            allDeletedTickets: state.allDeletedTickets.splice(allDeletedIdx, 1),
            deletedTickets: state.deletedTickets.splice(deletedIdx, 1)
        };
    },
    [types_1.CHANGE_DELETED_TICKETS_PAGE]: (state, action) => {
        const pageIndex = action.payload.pageIndex;
        return {
            ...state,
            deletedTickets: state.allDeletedTickets.slice(pageIndex * 15, (pageIndex + 1) * 15)
        };
    },
    [types_1.PERM_DELETE_TICKET.SUCCESS]: (state, action) => {
        const deletedIdx = state.deletedTickets.findIndex(i => {
            return i.get('_id') === action.payload._id;
        });
        const allDeletedIdx = state.allDeletedTickets.findIndex(i => {
            return i.get('_id') === action.payload._id;
        });
        return {
            ...state,
            allDeletedTickets: state.allDeletedTickets.splice(allDeletedIdx, 1),
            deletedTickets: state.deletedTickets.splice(deletedIdx, 1)
        };
    }
}, initialState);
exports.default = settingsReducer;
