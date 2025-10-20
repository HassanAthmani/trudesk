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
exports.connectionuri = exports.trudeskDatabase = exports.init = exports.getConnectionUri = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const config_1 = __importDefault(require("../config"));
const logger_1 = __importDefault(require("../logger"));
// Register the models with require
require('../models');
// End Type Defs
const db = {
    connection: global.dbConnection
};
function getConnectionUri() {
    let CONNECTION_URI;
    const mongoConnectionUri = {
        server: process.env["TD_MONGODB_SERVER"] || config_1.default.get('mongo:host'),
        port: process.env["TD_MONGODB_PORT"] || config_1.default.get('mongo:port') || '27017',
        username: process.env["TD_MONGODB_USERNAME"] || config_1.default.get('mongo:username'),
        password: process.env["TD_MONGODB_PASSWORD"] || config_1.default.get('mongo:password'),
        database: process.env["TD_MONGODB_DATABASE"] || config_1.default.get('mongo:database'),
        shard: process.env["TD_MONGODB_SHARD"] || config_1.default.get('mongo:shard')
    };
    if (!mongoConnectionUri.username) {
        CONNECTION_URI =
            'mongodb://' + mongoConnectionUri.server + ':' + mongoConnectionUri.port + '/' + mongoConnectionUri.database;
        if (mongoConnectionUri.shard)
            CONNECTION_URI = 'mongodb+srv://' + mongoConnectionUri.server + '/' + mongoConnectionUri.database;
    }
    else {
        mongoConnectionUri.password = encodeURIComponent(mongoConnectionUri.password);
        if (mongoConnectionUri.shard)
            CONNECTION_URI =
                'mongodb+srv://' +
                    mongoConnectionUri.username +
                    ':' +
                    mongoConnectionUri.password +
                    '@' +
                    mongoConnectionUri.server +
                    '/' +
                    mongoConnectionUri.database;
        else
            CONNECTION_URI =
                'mongodb://' +
                    mongoConnectionUri.username +
                    ':' +
                    mongoConnectionUri.password +
                    '@' +
                    mongoConnectionUri.server +
                    ':' +
                    mongoConnectionUri.port +
                    '/' +
                    mongoConnectionUri.database;
    }
    return CONNECTION_URI;
}
exports.getConnectionUri = getConnectionUri;
async function init(callback, connectionString, opts) {
    let options = {
        keepAlive: true,
        connectTimeoutMS: 30000,
        serverSelectionTimeoutMS: 5000
    };
    if (opts)
        options = opts;
    options.dbName = process.env["TD_MONGODB_DATABASE"] || config_1.default.get("mongo:database");
    let CONNECTION_URI;
    if (connectionString) {
        CONNECTION_URI = connectionString;
        options.dbName = '';
    }
    else if (process.env["TD_MONGODB_URI"]) {
        CONNECTION_URI = process.env["TD_MONGODB_URI"];
    }
    else {
        CONNECTION_URI = getConnectionUri();
    }
    if (db.connection) {
        return callback(null, db);
    }
    global.CONNECTION_URI = CONNECTION_URI;
    mongoose_1.default.Promise = global.Promise;
    mongoose_1.default.set('strictQuery', true);
    mongoose_1.default
        .connect(CONNECTION_URI, options)
        .then(function () {
        if (!process.env["FORK"]) {
            logger_1.default.info('Connected to MongoDB');
        }
        db.connection = mongoose_1.default.connection;
        global.dbConnection = db.connection;
        mongoose_1.default.connection.db.admin()
            .command({ buildInfo: 1 }, function (err, result) {
            if (err)
                logger_1.default.warn(err.message);
            db.version = result ? result["version"] : 'unknown';
            return callback(null, db);
        });
    })
        .catch(function (e) {
        logger_1.default.error('Oh no, something went wrong with DB! - ' + e.message);
        db.connection = null;
        global.dbConnection = null;
        return callback(e, null);
    });
}
exports.init = init;
exports.trudeskDatabase = db;
exports.connectionuri = getConnectionUri();
exports.default = exports.trudeskDatabase;
