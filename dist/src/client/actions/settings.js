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
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteRole = exports.updatePermissions = exports.createRole = exports.changeDeletedTicketsPage = exports.permDeleteTicket = exports.restoreDeletedTicket = exports.fetchDeletedTickets = exports.backupNow = exports.fetchBackups = exports.fetchMongoDBTools = exports.updateColorScheme = exports.updateMultipleSettings = exports.updateSetting = exports.fetchSettings = void 0;
const redux_actions_1 = require("redux-actions");
const types_1 = require("./types");
exports.fetchSettings = (0, redux_actions_1.createAction)(types_1.FETCH_SETTINGS.ACTION);
exports.updateSetting = (0, redux_actions_1.createAction)(types_1.UPDATE_SETTING.ACTION, input => ({
    name: input.name,
    value: input.value,
    stateName: input.stateName,
    noSnackbar: input.noSnackbar ? input.noSnackbar : false
}), () => ({ thunk: true }) // Allows for thunk style promises in redux-saga
);
exports.updateMultipleSettings = (0, redux_actions_1.createAction)(types_1.UPDATE_MULTIPLE_SETTINGS.ACTION);
exports.updateColorScheme = (0, redux_actions_1.createAction)(types_1.UPDATE_COLORSCHEME.ACTION);
exports.fetchMongoDBTools = (0, redux_actions_1.createAction)(types_1.FETCH_MONGODB_TOOLS.ACTION);
exports.fetchBackups = (0, redux_actions_1.createAction)(types_1.FETCH_BACKUPS.ACTION);
exports.backupNow = (0, redux_actions_1.createAction)(types_1.BACKUP_NOW.ACTION);
exports.fetchDeletedTickets = (0, redux_actions_1.createAction)(types_1.FETCH_DELETED_TICKETS.ACTION);
exports.restoreDeletedTicket = (0, redux_actions_1.createAction)(types_1.RESTORE_DELETED_TICKET.ACTION);
exports.permDeleteTicket = (0, redux_actions_1.createAction)(types_1.PERM_DELETE_TICKET.ACTION);
exports.changeDeletedTicketsPage = (0, redux_actions_1.createAction)(types_1.CHANGE_DELETED_TICKETS_PAGE.ACTION, pageIndex => ({
    pageIndex
}));
exports.createRole = (0, redux_actions_1.createAction)(types_1.CREATE_ROLE.ACTION);
exports.updatePermissions = (0, redux_actions_1.createAction)(types_1.UPDATE_PERMISSIONS.ACTION);
exports.deleteRole = (0, redux_actions_1.createAction)(types_1.DELETE_ROLE.ACTION);
