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
 *  Updated:    7/14/22 6:43 PM
 *  Copyright (c) 2014-2022. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const effects_1 = require("redux-saga/effects");
const types_1 = require("actions/types");
const api_1 = __importDefault(require("../../api"));
const logger_1 = __importDefault(require("../../logger"));
const helpers_1 = __importDefault(require("lib/helpers"));
function downloadReport(response, filename) {
    const headers = response.headers;
    const blob = new Blob([response.data], { type: headers['content-type'] });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = `${filename}.csv`;
    link.click();
    link.remove();
}
function* generateReport({ payload, meta }) {
    try {
        const response = yield (0, effects_1.call)(api_1.default.reports.generate, payload);
        yield (0, effects_1.put)({ type: types_1.GENERATE_REPORT.SUCCESS, response, meta });
        downloadReport(response, payload.filename);
    }
    catch (error) {
        const errorText = error.response ? error.response.data.error : error;
        if (error.response && error.response.status !== (401 || 403)) {
            logger_1.default.error(errorText, error);
            console.log(errorText);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        }
        yield (0, effects_1.put)({ type: types_1.GENERATE_REPORT.ERROR, error });
    }
}
function* watch() {
    yield (0, effects_1.takeLatest)(types_1.GENERATE_REPORT.ACTION, generateReport);
}
exports.default = watch;
