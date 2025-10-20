#!/usr/bin/env node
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
 *  Updated:    5/11/22 2:26 AM
 *  Copyright (c) 2014-2022 Trudesk, Inc. All rights reserved.
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const async_1 = __importDefault(require("async"));
const package_json_1 = __importDefault(require("../package.json"));
const config_1 = require("./config");
const database_1 = require("./database");
const elasticsearch_1 = __importDefault(require("./elasticsearch"));
const installserver_1 = require("./installserver");
const logger_1 = __importDefault(require("./logger"));
const mailCheck_1 = __importDefault(require("./mailer/mailCheck"));
const migration_1 = __importDefault(require("./migration"));
const models_1 = __importDefault(require("./models"));
const permissions_1 = __importDefault(require("./permissions"));
const buildsass_1 = __importDefault(require("./sass/buildsass"));
const defaults_1 = require("./settings/defaults");
const socketserver_1 = require("./socketserver");
const taskrunner_1 = __importDefault(require("./taskrunner"));
const webserver_1 = __importStar(require("./webserver"));
const isDocker = process.env['TRUDESK_DOCKER'] || false;
global.forks = [];
global.env = process.env['NODE_ENV'] || 'development';
if (!process.env['FORK']) {
    logger_1.default.info('    .                              .o8                     oooo');
    logger_1.default.info('  .o8                             "888                     `888');
    logger_1.default.info('.o888oo oooo d8b oooo  oooo   .oooo888   .ooooo.   .oooo.o  888  oooo');
    logger_1.default.info('  888   `888""8P `888  `888  d88\' `888  d88\' `88b d88(  "8  888 .8P\'');
    logger_1.default.info('  888    888      888   888  888   888  888ooo888 `"Y88b.   888888.');
    logger_1.default.info('  888 .  888      888   888  888   888  888    .o o.  )88b  888 `88b.');
    logger_1.default.info('  "888" d888b     `V88V"V8P\' `Y8bod88P" `Y8bod8P\' 8""888P\' o888o o888o');
    logger_1.default.info('==========================================================================');
    logger_1.default.info('trudesk v' + package_json_1.default.version + ' Copyright (C) 2014-2022 Trudesk Inc. (POLONEL)');
    logger_1.default.info('');
    logger_1.default.info('                         COMMUNITY EDITION');
    logger_1.default.info('');
    logger_1.default.info('Running in: ' + global.env);
    logger_1.default.info('Server Time: ' + new Date());
}
// Make sure we convert the .json file to .yml
(0, config_1.checkForOldConfig)();
function launchInstallServer() {
    (0, installserver_1.installServer)(function () {
        return logger_1.default.info('Trudesk Install Server Running...');
    });
}
if (!(0, config_1.hasConfigFile)() && !isDocker) {
    launchInstallServer();
}
function start() {
    if (!isDocker)
        (0, config_1.loadConfig)();
    (0, database_1.init)(function (err) {
        if (err) {
            logger_1.default.error('FETAL: ' + err.message);
            logger_1.default.warn('Retrying to connect to MongoDB in 10secs...');
            setTimeout(function () {
                (0, database_1.init)(dbCallback);
            }, 10000);
        }
        else {
            dbCallback(err, database_1.trudeskDatabase);
        }
    });
}
function launchServer(db) {
    (0, webserver_1.init)(db, () => {
        async_1.default.series([
            function (next) {
                (0, defaults_1.init)(next);
            },
            function (next) {
                permissions_1.default.register(next);
            },
            function (next) {
                elasticsearch_1.default.init(function (err) {
                    if (err) {
                        logger_1.default.error(err);
                    }
                    return next();
                });
            },
            function (next) {
                (0, socketserver_1.SocketServer)(webserver_1.default);
                return next();
            },
            function (next) {
                // Start Check Mail
                const settingSchema = models_1.default.SettingModel;
                settingSchema.getSettingByName('mailer:check:enable', function (err, mailCheckEnabled) {
                    if (err) {
                        logger_1.default.warn(err);
                        return next(err);
                    }
                    if (mailCheckEnabled && mailCheckEnabled.value) {
                        settingSchema.getSettings(function (err, settings) {
                            if (err)
                                return next(err);
                            logger_1.default.debug('Starting MailCheck...');
                            mailCheck_1.default.init(settings);
                            return next();
                        });
                    }
                    else {
                        return next();
                    }
                });
            },
            function (next) {
                migration_1.default.run(next);
            },
            function (next) {
                logger_1.default.debug('Building dynamic sass...');
                buildsass_1.default.build(next);
            },
            function (next) {
                return taskrunner_1.default.init(next);
            },
        ], function (err) {
            if (err)
                throw err;
            (0, webserver_1.webServerListen)(function () {
                logger_1.default.info('Trudesk Ready');
            });
        });
    });
}
function dbCallback(err, db) {
    if (err || !db) {
        return start();
    }
    if (isDocker) {
        const s = models_1.default.SettingModel;
        s.getSettingByName('installed', function (err, installed) {
            if (err)
                return start();
            if (!installed) {
                return launchInstallServer();
            }
            else {
                return launchServer(db);
            }
        });
    }
    else {
        return launchServer(db);
    }
}
if ((0, config_1.hasConfigFile)() || isDocker)
    start();
