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
exports.webServerListen = exports.init = exports.Port = exports.HTTPServer = exports.ExpressApp = void 0;
const express_1 = __importDefault(require("express"));
const http_1 = __importDefault(require("http"));
const lodash_1 = __importDefault(require("lodash"));
const nconf_1 = __importDefault(require("nconf"));
const logger_1 = __importDefault(require("./logger"));
const middleware_1 = __importDefault(require("./middleware"));
const routes_1 = __importDefault(require("./routes"));
const nconf = nconf_1.default.argv().env();
exports.ExpressApp = (0, express_1.default)();
exports.HTTPServer = http_1.default.createServer(exports.ExpressApp);
exports.Port = nconf.get('port') || 8118;
const webserver = {
    server: exports.HTTPServer
};
const init = async (db, callback, port) => {
    if (port)
        exports.Port = port;
    (0, middleware_1.default)(exports.ExpressApp, db, (routeMiddleware, store) => {
        webserver.sessionStore = store;
        (0, routes_1.default)(exports.ExpressApp, routeMiddleware);
        // Load Events
        require('./emitter/events');
        if (typeof callback === 'function')
            callback();
    });
};
exports.init = init;
const webServerListen = (callback, port) => {
    if (port)
        exports.Port = port;
    exports.HTTPServer.on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
            logger_1.default.error('Address in use, exiting...');
            exports.HTTPServer.close();
        }
        else {
            logger_1.default.error(err.message);
            throw err;
        }
    });
    exports.HTTPServer.listen(exports.Port, '0.0.0.0', () => {
        logger_1.default.info('Trudesk is now listening on port: ' + exports.Port);
        if (lodash_1.default.isFunction(callback))
            return callback();
    });
};
exports.webServerListen = webServerListen;
exports.default = webserver;
