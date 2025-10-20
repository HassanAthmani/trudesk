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
 *  Updated:    5/17/19 2:03 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.forceRefresh = exports.init = void 0;
const lodash_1 = __importDefault(require("lodash"));
const node_cache_1 = __importDefault(require("node-cache"));
const path_1 = __importDefault(require("path"));
const child_process_1 = require("child_process");
const cache = {};
function init(cacheEnvVars) {
    global.cache = new node_cache_1.default({ checkperiod: 0 });
    cache.memLimit = process.env['CACHE_MEMLIMIT'] || '2048';
    const env = { FORK: 1, NODE_ENV: global.env, TIMEZONE: global.timezone };
    cache.env = lodash_1.default.merge(cacheEnvVars, env);
    spawnCache();
    setInterval(spawnCache, 55 * 60 * 1000);
}
exports.init = init;
function forceRefresh() {
    spawnCache();
}
exports.forceRefresh = forceRefresh;
function spawnCache() {
    const n = (0, child_process_1.fork)(path_1.default.join(__dirname, './index'), {
        // execArgv: ['--max-old-space-size=' + cache.memLimit],
        env: cache.env,
    });
    cache.fork = n;
    global.forks.push({ name: 'cache', fork: n });
    n.on('message', function (data) {
        if (data.cache) {
            global.cache.data = data.cache.data;
        }
    });
    n.on('close', function () {
        lodash_1.default.remove(global.forks, function (i) {
            return i.name === 'cache';
        });
    });
}
exports.default = cache;
