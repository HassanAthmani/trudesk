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
 *  Updated:    1/20/19 4:43 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.init = void 0;
const node_cache_1 = __importDefault(require("node-cache"));
const async_1 = __importDefault(require("async"));
const lodash_1 = __importDefault(require("lodash"));
const logger_1 = __importDefault(require("../logger"));
const moment_timezone_1 = __importDefault(require("moment-timezone"));
const config_1 = require("../config");
const database_1 = require("../database");
let cache;
global.env = process.env['NODE_ENV'] || 'production';
let refreshTimer;
let lastUpdated = moment_timezone_1.default.utc().tz(process.env['TIMEZONE'] || 'America/New_York');
const init = function () {
    return new Promise((resolve, reject) => {
        try {
            cache = new node_cache_1.default({
                checkperiod: 0
            });
            refreshCache(() => {
                logger_1.default.debug('Cache Loaded');
                return resolve();
            });
        }
        catch (err) {
            reject(err);
        }
    });
};
exports.init = init;
function restartRefreshClock() {
    if (refreshTimer) {
        clearInterval(refreshTimer);
    }
    lastUpdated = (0, moment_timezone_1.default)();
    refreshTimer = setInterval(function () {
        refreshCache();
        logger_1.default.debug('Refreshing Cache...');
    }, 55 * 60 * 1000);
}
const refreshCache = function (callback) {
    async_1.default.waterfall([
        function (done) {
            const ticketSchema = require('../models/ticket');
            ticketSchema.getForCache(function (e, tickets) {
                if (e)
                    return done(e);
                logger_1.default.debug('Pulled ' + tickets.length);
                return done(null, tickets);
            });
        },
        function (tickets, cb) {
            async_1.default.parallel([
                function (done) {
                    const ticketStats = require('./ticketStats');
                    ticketStats(tickets, function (err, stats) {
                        if (err)
                            return done(err);
                        const expire = 3600; // 1 hour
                        cache.set('tickets:overview:lastUpdated', stats.lastUpdated, expire);
                        cache.set('tickets:overview:e30:ticketCount', stats.e30.tickets, expire);
                        cache.set('tickets:overview:e30:closedTickets', stats.e30.closedTickets, expire);
                        cache.set('tickets:overview:e30:responseTime', stats.e30.avgResponse, expire);
                        cache.set('tickets:overview:e30:graphData', stats.e30.graphData, expire);
                        cache.set('tickets:overview:e60:ticketCount', stats.e60.tickets, expire);
                        cache.set('tickets:overview:e60:closedTickets', stats.e60.closedTickets, expire);
                        cache.set('tickets:overview:e60:responseTime', stats.e60.avgResponse, expire);
                        cache.set('tickets:overview:e60:graphData', stats.e60.graphData, expire);
                        cache.set('tickets:overview:e90:ticketCount', stats.e90.tickets, expire);
                        cache.set('tickets:overview:e90:closedTickets', stats.e90.closedTickets, expire);
                        cache.set('tickets:overview:e90:responseTime', stats.e90.avgResponse, expire);
                        cache.set('tickets:overview:e90:graphData', stats.e90.graphData, expire);
                        cache.set('tickets:overview:e180:ticketCount', stats.e180.tickets, expire);
                        cache.set('tickets:overview:e180:closedTickets', stats.e180.closedTickets, expire);
                        cache.set('tickets:overview:e180:responseTime', stats.e180.avgResponse, expire);
                        cache.set('tickets:overview:e180:graphData', stats.e180.graphData, expire);
                        cache.set('tickets:overview:e365:ticketCount', stats.e365.tickets, expire);
                        cache.set('tickets:overview:e365:closedTickets', stats.e365.closedTickets, expire);
                        cache.set('tickets:overview:e365:responseTime', stats.e365.avgResponse, expire);
                        cache.set('tickets:overview:e365:graphData', stats.e365.graphData, expire);
                        return done();
                    });
                },
                function (done) {
                    const tagStats = require('./tagStats');
                    async_1.default.parallel([
                        function (c) {
                            tagStats(tickets, 30, function (err, stats) {
                                if (err)
                                    return c(err);
                                cache.set('tags:30:usage', stats, 3600);
                                return c();
                            });
                        },
                        function (c) {
                            tagStats(tickets, 60, function (err, stats) {
                                if (err)
                                    return c(err);
                                cache.set('tags:60:usage', stats, 3600);
                                return c();
                            });
                        },
                        function (c) {
                            tagStats(tickets, 90, function (err, stats) {
                                if (err)
                                    return c(err);
                                cache.set('tags:90:usage', stats, 3600);
                                return c();
                            });
                        },
                        function (c) {
                            tagStats(tickets, 180, function (err, stats) {
                                if (err)
                                    return c(err);
                                cache.set('tags:180:usage', stats, 3600);
                                return c();
                            });
                        },
                        function (c) {
                            tagStats(tickets, 365, function (err, stats) {
                                if (err)
                                    return c(err);
                                cache.set('tags:365:usage', stats, 3600);
                                return c();
                            });
                        },
                        function (c) {
                            tagStats(tickets, 0, function (err, stats) {
                                if (err)
                                    return c(err);
                                cache.set('tags:0:usage', stats, 3600);
                                return c();
                            });
                        }
                    ], function (err) {
                        return done(err);
                    });
                },
                function (done) {
                    const quickStats = require('./quickStats');
                    quickStats(tickets, function (err, stats) {
                        if (err)
                            return done(err);
                        cache.set('quickstats:mostRequester', stats.mostRequester, 3600);
                        cache.set('quickstats:mostCommenter', stats.mostCommenter, 3600);
                        cache.set('quickstats:mostAssignee', stats.mostAssignee, 3600);
                        cache.set('quickstats:mostActiveTicket', stats.mostActiveTicket, 3600);
                        return done();
                    });
                }
            ], function (err) {
                tickets = null;
                return cb(err);
            });
        }
    ], function (err) {
        if (err)
            return logger_1.default.warn(err);
        // Send to parent
        process.send({ cache });
        cache.flushAll();
        if (lodash_1.default.isFunction(callback)) {
            return callback(err);
        }
    });
};
(function () {
    process.on('message', function (message) {
        if (message.name === 'cache:refresh') {
            logger_1.default.debug('Refreshing Cache....');
            const now = (0, moment_timezone_1.default)();
            const timeSinceLast = Math.round(moment_timezone_1.default.duration(now.diff(lastUpdated)).asMinutes());
            if (timeSinceLast < 5) {
                const i = 5 - timeSinceLast;
                logger_1.default.debug('Cannot refresh cache for another ' + i + ' minutes');
                return false;
            }
            refreshCache(function () {
                logger_1.default.debug('Cache Refreshed at ' + lastUpdated.format('hh:mm:ssa'));
                restartRefreshClock();
            });
        }
        if (message.name === 'cache:refresh:force') {
            logger_1.default.debug('Forcing Refreshing Cache....');
            refreshCache(function () {
                logger_1.default.debug('Cache Refreshed at ' + lastUpdated.format('hh:mm:ssa'));
                restartRefreshClock();
            });
        }
    });
    (0, config_1.loadConfig)();
    (0, database_1.init)(async function (err) {
        if (err) {
            logger_1.default.error(err);
            process.exit(1);
        }
        try {
            await (0, exports.init)();
        }
        catch (e) {
            logger_1.default.error(err);
            process.exit(1);
        }
    });
})();
