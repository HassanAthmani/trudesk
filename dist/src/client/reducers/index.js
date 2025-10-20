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
const redux_1 = require("redux");
const shared_1 = __importDefault(require("./shared"));
const common_1 = __importDefault(require("./shared/common"));
const releasesReducer_1 = __importDefault(require("./shared/releasesReducer"));
const themeReducer_1 = __importDefault(require("./shared/themeReducer"));
const modalReducer_1 = __importDefault(require("./shared/modalReducer"));
const sidebarReducer_1 = __importDefault(require("./sidebarReducer"));
const settings_1 = __importDefault(require("./settings"));
const dashboardReducer_1 = __importDefault(require("./dashboardReducer"));
const ticketsReducer_1 = __importDefault(require("./ticketsReducer"));
const tagsReducer_1 = __importDefault(require("./tagsReducer"));
const accountsReducer_1 = __importDefault(require("./accountsReducer"));
const groupsReducer_1 = __importDefault(require("./groupsReducer"));
const teamsReducer_1 = __importDefault(require("./teamsReducer"));
const departmentsReducer_1 = __importDefault(require("./departmentsReducer"));
const noticesReducer_1 = __importDefault(require("./noticesReducer"));
const searchReducer_1 = __importDefault(require("./searchReducer"));
const messagesReducer_1 = __importDefault(require("./messagesReducer"));
const aboutReducer_1 = __importDefault(require("./aboutReducer"));
const IndexReducer = (0, redux_1.combineReducers)({
    shared: shared_1.default,
    common: common_1.default,
    releases: releasesReducer_1.default,
    theme: themeReducer_1.default,
    searchState: searchReducer_1.default,
    modal: modalReducer_1.default,
    sidebar: sidebarReducer_1.default,
    dashboardState: dashboardReducer_1.default,
    ticketsState: ticketsReducer_1.default,
    accountsState: accountsReducer_1.default,
    groupsState: groupsReducer_1.default,
    teamsState: teamsReducer_1.default,
    departmentsState: departmentsReducer_1.default,
    noticesState: noticesReducer_1.default,
    settings: settings_1.default,
    tagsSettings: tagsReducer_1.default,
    messagesState: messagesReducer_1.default,
    aboutState: aboutReducer_1.default
});
exports.default = IndexReducer;
