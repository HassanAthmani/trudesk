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
const effects_1 = require("redux-saga/effects");
const common_1 = __importDefault(require("./common"));
const dashboard_1 = __importDefault(require("./dashboard"));
const settings_1 = __importDefault(require("./settings"));
const tickets_1 = __importDefault(require("./tickets"));
const accounts_1 = __importDefault(require("./accounts"));
const groups_1 = __importDefault(require("./groups"));
const teams_1 = __importDefault(require("./teams"));
const departments_1 = __importDefault(require("./departments"));
const notices_1 = __importDefault(require("./notices"));
const search_1 = __importDefault(require("./search"));
const messages_1 = __importDefault(require("./messages"));
const reports_1 = __importDefault(require("./reports"));
function* IndexSagas() {
    yield (0, effects_1.all)([
        (0, common_1.default)(),
        (0, dashboard_1.default)(),
        (0, tickets_1.default)(),
        (0, settings_1.default)(),
        (0, accounts_1.default)(),
        (0, groups_1.default)(),
        (0, teams_1.default)(),
        (0, departments_1.default)(),
        (0, notices_1.default)(),
        (0, search_1.default)(),
        (0, messages_1.default)(),
        (0, reports_1.default)()
    ]);
}
exports.default = IndexSagas;
