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
exports.UPDATE_GROUP = exports.CREATE_GROUP = exports.FETCH_GROUPS = exports.GEN_MFA = exports.SAVE_PROFILE = exports.UNLOAD_ACCOUNTS = exports.ENABLE_ACCOUNT = exports.DELETE_ACCOUNT = exports.SAVE_EDIT_ACCOUNT = exports.CREATE_ACCOUNT = exports.FETCH_ACCOUNTS_CREATE_TICKET = exports.FETCH_ACCOUNTS = exports.TRANSFER_TO_THIRDPARTY = exports.CREATE_TAG = exports.TAGS_UPDATE_CURRENT_PAGE = exports.GET_TAGS_WITH_PAGE = exports.DELETE_PRIORITY = exports.UPDATE_PRIORITY = exports.CREATE_PRIORITY = exports.FETCH_PRIORITIES = exports.DELETE_TICKET_TYPE = exports.RENAME_TICKET_TYPE = exports.CREATE_TICKET_TYPE = exports.FETCH_TICKET_TAGS = exports.FETCH_TICKET_TYPES = exports.TICKET_EVENT = exports.TICKET_UPDATED = exports.UNLOAD_TICKETS = exports.DELETE_TICKET = exports.CREATE_TICKET = exports.FETCH_TICKETS = exports.FETCH_DASHBOARD_OVERDUE_TICKETS = exports.FETCH_DASHBOARD_TOP_TAGS = exports.FETCH_DASHBOARD_TOP_GROUPS = exports.FETCH_DASHBOARD_DATA = exports.NAV_CHANGE = exports.FETCH_ABOUT_STATS = exports.FETCH_RELEASES = exports.FETCH_THEME = exports.FETCH_VIEWDATA = exports.UPDATE_ROLE_ORDER = exports.FETCH_ROLES = exports.SET_SESSION_USER = exports.CLEAR_NOTICE = exports.SHOW_NOTICE = exports.CLEAR_MODAL = exports.HIDE_MODAL = exports.SHOW_MODAL = exports.UPDATE_SOCKET = exports.INIT_SOCKET = void 0;
exports.DELETE_ROLE = exports.CREATE_ROLE = exports.UPDATE_PERMISSIONS = exports.CHANGE_DELETED_TICKETS_PAGE = exports.PERM_DELETE_TICKET = exports.RESTORE_DELETED_TICKET = exports.FETCH_DELETED_TICKETS = exports.BACKUP_NOW = exports.FETCH_BACKUPS = exports.FETCH_MONGODB_TOOLS = exports.UPDATE_COLORSCHEME = exports.UPDATE_MULTIPLE_SETTINGS = exports.UPDATE_SETTING = exports.FETCH_SETTINGS = exports.UNLOAD_SEARCH_RESULTS = exports.FETCH_SEARCH_RESULTS = exports.GENERATE_REPORT = exports.UNLOAD_NOTICES = exports.DELETE_NOTICE = exports.UPDATE_NOTICE = exports.CREATE_NOTICE = exports.FETCH_NOTICES = exports.MESSAGES_UI_RECEIVE = exports.MESSAGES_SEND = exports.DELETE_CONVERSATION = exports.UNLOAD_SINGLE_CONVERSATION = exports.SET_CURRENT_CONVERSATION = exports.FETCH_SINGLE_CONVERSATION = exports.UNLOAD_CONVERSATIONS = exports.FETCH_CONVERSATIONS = exports.UNLOAD_DEPARTMENTS = exports.DELETE_DEPARTMENT = exports.UPDATE_DEPARTMENT = exports.CREATE_DEPARTMENT = exports.FETCH_DEPARTMENTS = exports.UNLOAD_TEAMS = exports.DELETE_TEAM = exports.SAVE_EDIT_TEAM = exports.CREATE_TEAM = exports.FETCH_TEAMS = exports.UNLOAD_GROUPS = exports.DELETE_GROUP = void 0;
const redux_define_1 = require("redux-define");
const stateConstants_1 = require("./stateConstants");
// Shared
exports.INIT_SOCKET = (0, redux_define_1.defineAction)('INIT_SOCKET', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.UPDATE_SOCKET = (0, redux_define_1.defineAction)('UPDATE_SOCKET', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.SHOW_MODAL = (0, redux_define_1.defineAction)('SHOW_MODAL');
exports.HIDE_MODAL = (0, redux_define_1.defineAction)('HIDE_MODAL');
exports.CLEAR_MODAL = (0, redux_define_1.defineAction)('CLEAR_MODAL');
exports.SHOW_NOTICE = (0, redux_define_1.defineAction)('SHOW_NOTICE', [stateConstants_1.SUCCESS]);
exports.CLEAR_NOTICE = (0, redux_define_1.defineAction)('CLEAR_NOTICE');
exports.SET_SESSION_USER = (0, redux_define_1.defineAction)('SET_SESSION_USER', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.FETCH_ROLES = (0, redux_define_1.defineAction)('FETCH_ROLES', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.UPDATE_ROLE_ORDER = (0, redux_define_1.defineAction)('UPDATE_ROLE_ORDER', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.FETCH_VIEWDATA = (0, redux_define_1.defineAction)('FETCH_VIEWDATA', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.FETCH_THEME = (0, redux_define_1.defineAction)('FETCH_THEME', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.FETCH_RELEASES = (0, redux_define_1.defineAction)('FETCH_RELEASES', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.FETCH_ABOUT_STATS = (0, redux_define_1.defineAction)('FETCH_ABOUT_STATS', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
// Common Nav Change
exports.NAV_CHANGE = (0, redux_define_1.defineAction)('NAV_CHANGE');
// Dashboard
exports.FETCH_DASHBOARD_DATA = (0, redux_define_1.defineAction)('FETCH_DASHBOARD_DATA', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.FETCH_DASHBOARD_TOP_GROUPS = (0, redux_define_1.defineAction)('FETCH_DASHBOARD_TOP_GROUPS', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.FETCH_DASHBOARD_TOP_TAGS = (0, redux_define_1.defineAction)('FETCH_DASHBOARD_TOP_TAGS', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.FETCH_DASHBOARD_OVERDUE_TICKETS = (0, redux_define_1.defineAction)('FETCH_DASHBOARD_OVERDUE_TICKETS', [
    stateConstants_1.SUCCESS,
    stateConstants_1.PENDING,
    stateConstants_1.ERROR
]);
// Tickets
exports.FETCH_TICKETS = (0, redux_define_1.defineAction)('FETCH_TICKETS', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.CREATE_TICKET = (0, redux_define_1.defineAction)('CREATE_TICKET', [stateConstants_1.PENDING, stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.DELETE_TICKET = (0, redux_define_1.defineAction)('DELETE_TICKET', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.UNLOAD_TICKETS = (0, redux_define_1.defineAction)('UNLOAD_TICKETS', [stateConstants_1.SUCCESS]);
exports.TICKET_UPDATED = (0, redux_define_1.defineAction)('TICKET_UPDATED', [stateConstants_1.SUCCESS]);
exports.TICKET_EVENT = (0, redux_define_1.defineAction)('TICKET_EVENT', [stateConstants_1.SUCCESS]);
exports.FETCH_TICKET_TYPES = (0, redux_define_1.defineAction)('FETCH_TICKET_TYPES', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.FETCH_TICKET_TAGS = (0, redux_define_1.defineAction)('FETCH_TICKET_TAGS', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.CREATE_TICKET_TYPE = (0, redux_define_1.defineAction)('CREATE_TICKET_TYPE', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.RENAME_TICKET_TYPE = (0, redux_define_1.defineAction)('RENAME_TICKET_TYPE', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.DELETE_TICKET_TYPE = (0, redux_define_1.defineAction)('DELETE_TICKET_TYPE', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.FETCH_PRIORITIES = (0, redux_define_1.defineAction)('FETCH_PRIORITIES', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.CREATE_PRIORITY = (0, redux_define_1.defineAction)('CREATE_PRIORITY', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.UPDATE_PRIORITY = (0, redux_define_1.defineAction)('UPDATE_PRIORITY', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.DELETE_PRIORITY = (0, redux_define_1.defineAction)('DELETE_PRIORITY', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.GET_TAGS_WITH_PAGE = (0, redux_define_1.defineAction)('GET_TAGS_WITH_PAGE', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.TAGS_UPDATE_CURRENT_PAGE = (0, redux_define_1.defineAction)('TAGS_UPDATE_CURRENT_PAGE', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.CREATE_TAG = (0, redux_define_1.defineAction)('CREATE_TAG', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.TRANSFER_TO_THIRDPARTY = (0, redux_define_1.defineAction)('TRANSFER_TO_THIRDPARTY', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
// Accounts
exports.FETCH_ACCOUNTS = (0, redux_define_1.defineAction)('FETCH_ACCOUNTS', [stateConstants_1.PENDING, stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.FETCH_ACCOUNTS_CREATE_TICKET = (0, redux_define_1.defineAction)('FETCH_ACCOUNTS_CREATE_TICKET', [stateConstants_1.PENDING, stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.CREATE_ACCOUNT = (0, redux_define_1.defineAction)('CREATE_ACCOUNT', [stateConstants_1.PENDING, stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.SAVE_EDIT_ACCOUNT = (0, redux_define_1.defineAction)('SAVE_EDIT_ACCOUNT', [stateConstants_1.PENDING, stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.DELETE_ACCOUNT = (0, redux_define_1.defineAction)('DELETE_ACCOUNT', [stateConstants_1.PENDING, stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.ENABLE_ACCOUNT = (0, redux_define_1.defineAction)('ENABLE_ACCOUNT', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.UNLOAD_ACCOUNTS = (0, redux_define_1.defineAction)('UNLOAD_ACCOUNTS', [stateConstants_1.SUCCESS]);
exports.SAVE_PROFILE = (0, redux_define_1.defineAction)('SAVE_PROFILE', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.GEN_MFA = (0, redux_define_1.defineAction)('GEN_MFA', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
// Groups
exports.FETCH_GROUPS = (0, redux_define_1.defineAction)('FETCH_GROUPS', [stateConstants_1.PENDING, stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.CREATE_GROUP = (0, redux_define_1.defineAction)('CREATE_GROUP', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.UPDATE_GROUP = (0, redux_define_1.defineAction)('UPDATE_GROUP', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.DELETE_GROUP = (0, redux_define_1.defineAction)('DELETE_GROUP', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.UNLOAD_GROUPS = (0, redux_define_1.defineAction)('UNLOAD_GROUPS', [stateConstants_1.SUCCESS]);
// Teams
exports.FETCH_TEAMS = (0, redux_define_1.defineAction)('FETCH_TEAMS', [stateConstants_1.PENDING, stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.CREATE_TEAM = (0, redux_define_1.defineAction)('CREATE_TEAM', [stateConstants_1.PENDING, stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.SAVE_EDIT_TEAM = (0, redux_define_1.defineAction)('SAVE_EDIT_TEAM', [stateConstants_1.PENDING, stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.DELETE_TEAM = (0, redux_define_1.defineAction)('DELETE_TEAM', [stateConstants_1.PENDING, stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.UNLOAD_TEAMS = (0, redux_define_1.defineAction)('UNLOAD_TEAMS', [stateConstants_1.SUCCESS]);
// Departments
exports.FETCH_DEPARTMENTS = (0, redux_define_1.defineAction)('FETCH_DEPARTMENTS', [stateConstants_1.PENDING, stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.CREATE_DEPARTMENT = (0, redux_define_1.defineAction)('CREATE_DEPARTMENT', [stateConstants_1.PENDING, stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.UPDATE_DEPARTMENT = (0, redux_define_1.defineAction)('UPDATE_DEPARTMENT', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.DELETE_DEPARTMENT = (0, redux_define_1.defineAction)('DELETE_DEPARTMENT', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.UNLOAD_DEPARTMENTS = (0, redux_define_1.defineAction)('UNLOAD_DEPARTMENTS', [stateConstants_1.SUCCESS]);
// Messages
exports.FETCH_CONVERSATIONS = (0, redux_define_1.defineAction)('FETCH_CONVERSATIONS', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.UNLOAD_CONVERSATIONS = (0, redux_define_1.defineAction)('UNLOAD_CONVERSATIONS', [stateConstants_1.SUCCESS]);
exports.FETCH_SINGLE_CONVERSATION = (0, redux_define_1.defineAction)('FETCH_SINGLE_CONVERSATION', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.SET_CURRENT_CONVERSATION = (0, redux_define_1.defineAction)('SET_CURRENT_CONVERSATION', [stateConstants_1.SUCCESS]);
exports.UNLOAD_SINGLE_CONVERSATION = (0, redux_define_1.defineAction)('UNLOAD_SINGLE_CONVERSATION', [stateConstants_1.SUCCESS]);
exports.DELETE_CONVERSATION = (0, redux_define_1.defineAction)('DELETE_CONVERSATION', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.MESSAGES_SEND = (0, redux_define_1.defineAction)('MESSAGES_SEND', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.MESSAGES_UI_RECEIVE = (0, redux_define_1.defineAction)('MESSAGES_UI_RECEIVE', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
// Notices
exports.FETCH_NOTICES = (0, redux_define_1.defineAction)('FETCH_NOTICES', [stateConstants_1.PENDING, stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.CREATE_NOTICE = (0, redux_define_1.defineAction)('CREATE_NOTICE', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.UPDATE_NOTICE = (0, redux_define_1.defineAction)('UPDATE_NOTICE', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.DELETE_NOTICE = (0, redux_define_1.defineAction)('DELETE_NOTICE', [stateConstants_1.PENDING, stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.UNLOAD_NOTICES = (0, redux_define_1.defineAction)('UNLOAD_NOTICES', [stateConstants_1.SUCCESS]);
// Reports
exports.GENERATE_REPORT = (0, redux_define_1.defineAction)('GENERATE_REPORT', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
// Search
exports.FETCH_SEARCH_RESULTS = (0, redux_define_1.defineAction)('FETCH_SEARCH_RESULTS', [stateConstants_1.SUCCESS, stateConstants_1.PENDING, stateConstants_1.ERROR]);
exports.UNLOAD_SEARCH_RESULTS = (0, redux_define_1.defineAction)('UNLOAD_SEARCH_RESULTS', [stateConstants_1.SUCCESS]);
// Settings
exports.FETCH_SETTINGS = (0, redux_define_1.defineAction)('FETCH_SETTINGS', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.UPDATE_SETTING = (0, redux_define_1.defineAction)('UPDATE_SETTING', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.UPDATE_MULTIPLE_SETTINGS = (0, redux_define_1.defineAction)('UPDATE_MULTIPLE_SETTINGS', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.UPDATE_COLORSCHEME = (0, redux_define_1.defineAction)('UPDATE_COLORSCHEME', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.FETCH_MONGODB_TOOLS = (0, redux_define_1.defineAction)('FETCH_MONGODB_TOOLS', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.FETCH_BACKUPS = (0, redux_define_1.defineAction)('FETCH_BACKUPS', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.BACKUP_NOW = (0, redux_define_1.defineAction)('BACKUP_NOW', [stateConstants_1.PENDING, stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.FETCH_DELETED_TICKETS = (0, redux_define_1.defineAction)('FETCH_DELETED_TICKETS', [stateConstants_1.PENDING, stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.RESTORE_DELETED_TICKET = (0, redux_define_1.defineAction)('RESTORE_DELETED_TICKET', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.PERM_DELETE_TICKET = (0, redux_define_1.defineAction)('PERM_DELETE_TICKET', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.CHANGE_DELETED_TICKETS_PAGE = (0, redux_define_1.defineAction)('CHANGE_DELETED_TICKETS_PAGE');
exports.UPDATE_PERMISSIONS = (0, redux_define_1.defineAction)('UPDATE_PERMISSIONS', [stateConstants_1.PENDING, stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.CREATE_ROLE = (0, redux_define_1.defineAction)('CREATE_ROLE', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
exports.DELETE_ROLE = (0, redux_define_1.defineAction)('DELETE_ROLE', [stateConstants_1.SUCCESS, stateConstants_1.ERROR]);
