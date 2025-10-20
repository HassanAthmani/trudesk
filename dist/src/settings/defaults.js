"use strict";
/*
      .                              .o8                     oooo
   .o8                             "888                     `888
 .o888oo oooo d8b oooo  oooo   .oooo888   .ooooo.   .oooo.o  888  oooo
   888   `888""8P `888  `888  d88' `888  d88' `88b d88(  "8  888 .8P'
   888    888      888   888  888   888  888ooo888 `"Y88b.   888888.
   888 .  888      888   888  888   888  888    .o o.  )88b  888 `88b.
   "888" d888b     `V88V"V8P' `Y8bod88P" `Y8bod8P' 8""888P' o888o o888o
 ========================================================================
 Created:    02/24/18
 Author:     Chris Brame

 **/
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
exports.init = void 0;
const async_1 = __importStar(require("async"));
const fs_extra_1 = __importDefault(require("fs-extra"));
const lodash_1 = __importDefault(require("lodash"));
const moment_timezone_1 = __importDefault(require("moment-timezone"));
const path_1 = __importDefault(require("path"));
const config_1 = __importDefault(require("../config"));
const database_1 = require("../database");
const logger_1 = __importDefault(require("../logger"));
const models_1 = require("../models");
const settingsDefaults = {};
const roleDefaults = {
    userGrants: ['tickets:create view update', 'comments:create view update'],
    supportGrants: [
        'tickets:*',
        'agent:*',
        'accounts:create update view import',
        'teams:create update view',
        'comments:create view update create delete',
        'reports:view create',
        'notices:*',
    ],
    adminGrants: [
        'admin:*',
        'agent:*',
        'chat:*',
        'tickets:*',
        'accounts:*',
        'groups:*',
        'teams:*',
        'departments:*',
        'comments:*',
        'reports:*',
        'notices:*',
        'settings:*',
        'api:*',
    ],
};
settingsDefaults.roleDefaults = roleDefaults;
function rolesDefault(callback) {
    async_1.default.series([
        function (done) {
            models_1.RoleModel.getRoleByName('User', function (err, role) {
                if (err)
                    return done(err);
                if (role)
                    return done();
                models_1.RoleModel.create({
                    name: 'User',
                    description: 'Default role for users',
                    grants: roleDefaults.userGrants,
                }, function (err, userRole) {
                    if (err)
                        return done(err);
                    models_1.SettingModel.getSettingByName('role:user:default', function (err, roleUserDefault) {
                        if (err)
                            return done(err);
                        if (roleUserDefault)
                            return done();
                        models_1.SettingModel.create({
                            name: 'role:user:default',
                            value: userRole._id,
                        }, done);
                    });
                });
            });
        },
        function (done) {
            models_1.RoleModel.getRoleByName('Support', function (err, role) {
                if (err)
                    return done(err);
                if (role) {
                    return done();
                    // role.updateGrants(supportGrants, done);
                }
                else
                    models_1.RoleModel.create({
                        name: 'Support',
                        description: 'Default role for agents',
                        grants: roleDefaults.supportGrants,
                    }, done);
            });
        },
        function (done) {
            models_1.RoleModel.getRoleByName('Admin', function (err, role) {
                if (err)
                    return done(err);
                if (role)
                    return done();
                // role.updateGrants(adminGrants, done);
                else {
                    models_1.RoleModel.create({
                        name: 'Admin',
                        description: 'Default role for admins',
                        grants: roleDefaults.adminGrants,
                    }, done);
                }
            });
        },
        function (done) {
            var roleOrderSchema = require('../models/roleorder');
            roleOrderSchema.getOrder(function (err, roleOrder) {
                if (err)
                    return done(err);
                if (roleOrder)
                    return done();
                models_1.RoleModel.getRoles(function (err, roles) {
                    if (err)
                        return done(err);
                    var roleOrder = [];
                    roleOrder.push(lodash_1.default.find(roles, { name: 'Admin' })._id);
                    roleOrder.push(lodash_1.default.find(roles, { name: 'Support' })._id);
                    roleOrder.push(lodash_1.default.find(roles, { name: 'User' })._id);
                    roleOrderSchema.create({
                        order: roleOrder,
                    }, done);
                });
            });
        },
    ], function (err) {
        if (err)
            throw err;
        return callback();
    });
}
function defaultUserRole(callback) {
    var roleOrderSchema = require('../models/roleorder');
    roleOrderSchema.getOrderLean(function (err, roleOrder) {
        if (err)
            return callback(err);
        if (!roleOrder)
            return callback();
        models_1.SettingModel.getSettingByName('role:user:default', function (err, roleDefault) {
            if (err)
                return callback(err);
            if (roleDefault)
                return callback();
            var lastId = lodash_1.default.last(roleOrder.order);
            models_1.SettingModel.create({
                name: 'role:user:default',
                value: lastId,
            }, callback);
        });
    });
}
function createDirectories(callback) {
    async_1.default.parallel([
        function (done) {
            fs_extra_1.default.ensureDir(path_1.default.resolve(config_1.default.trudeskRoot(), 'backups'), done);
        },
        function (done) {
            fs_extra_1.default.ensureDir(path_1.default.resolve(config_1.default.trudeskRoot(), 'restores'), done);
        },
    ], callback);
}
function downloadWin32MongoDBTools(callback) {
    var http = require('http');
    var os = require('os');
    var semver = require('semver');
    const dbVersion = database_1.trudeskDatabase.version || '5.0.6';
    var fileVersion = semver.major(dbVersion) + '.' + semver.minor(dbVersion);
    if (os.platform() === 'win32') {
        logger_1.default.debug('MongoDB version ' + fileVersion + ' detected.');
        var filename = 'mongodb-tools.' + fileVersion + '-win32x64.zip';
        var savePath = path_1.default.resolve(config_1.default.trudeskRoot(), 'src/backup/bin/win32/');
        fs_extra_1.default.ensureDirSync(savePath);
        if (!fs_extra_1.default.existsSync(path_1.default.join(savePath, 'mongodump.exe')) ||
            !fs_extra_1.default.existsSync(path_1.default.join(savePath, 'mongorestore.exe'))
        // !fs.existsSync(path.join(savePath, 'libeay32.dll')) ||
        // !fs.existsSync(path.join(savePath, 'ssleay32.dll'))
        ) {
            logger_1.default.debug('Windows platform detected. Downloading MongoDB Tools [' + filename + ']');
            fs_extra_1.default.emptyDirSync(savePath);
            var unzipper = require('unzipper');
            var file = fs_extra_1.default.createWriteStream(path_1.default.join(savePath, filename));
            http
                .get('http://storage.trudesk.io/tools/' + filename, function (response) {
                response.pipe(file);
                file.on('finish', function () {
                    file.close();
                });
                file.on('close', function () {
                    fs_extra_1.default.createReadStream(path_1.default.join(savePath, filename))
                        .pipe(unzipper.Extract({ path: savePath }))
                        .on('close', function () {
                        fs_extra_1.default.unlink(path_1.default.join(savePath, filename), callback);
                    });
                });
            })
                .on('error', function (err) {
                fs_extra_1.default.unlink(path_1.default.join(savePath, filename));
                logger_1.default.debug(err);
                return callback();
            });
        }
        else {
            return callback();
        }
    }
    else {
        return callback();
    }
}
function timezoneDefault(callback) {
    models_1.SettingModel.getSettingByName('gen:timezone', function (err, setting) {
        if (err) {
            logger_1.default.warn(err);
            if (lodash_1.default.isFunction(callback))
                return callback(err);
            return false;
        }
        if (!setting) {
            var defaultTimezone = new models_1.SettingModel({
                name: 'gen:timezone',
                value: 'America/New_York',
            });
            defaultTimezone.save(function (err, setting) {
                if (err) {
                    logger_1.default.warn(err);
                    if (lodash_1.default.isFunction(callback))
                        return callback(err);
                }
                logger_1.default.debug('Timezone set to ' + setting.value);
                moment_timezone_1.default.tz.setDefault(setting.value);
                global.timezone = setting.value;
                if (lodash_1.default.isFunction(callback))
                    return callback();
            });
        }
        else {
            logger_1.default.debug('Timezone set to ' + setting.value);
            moment_timezone_1.default.tz.setDefault(setting.value);
            global.timezone = setting.value;
            if (lodash_1.default.isFunction(callback))
                return callback();
        }
    });
}
function showTourSettingDefault(callback) {
    models_1.SettingModel.getSettingByName('showTour:enable', function (err, setting) {
        if (err) {
            logger_1.default.warn(err);
            if (lodash_1.default.isFunction(callback))
                return callback(err);
            return false;
        }
        if (!setting) {
            var defaultShowTour = new models_1.SettingModel({
                name: 'showTour:enable',
                value: 0,
            });
            defaultShowTour.save(function (err) {
                if (err) {
                    logger_1.default.warn(err);
                    if (lodash_1.default.isFunction(callback))
                        return callback(err);
                }
                if (lodash_1.default.isFunction(callback))
                    return callback();
            });
        }
        else if (lodash_1.default.isFunction(callback))
            return callback();
    });
}
function ticketTypeSettingDefault(callback) {
    models_1.SettingModel.getSettingByName('ticket:type:default', async function (err, setting) {
        if (err) {
            logger_1.default.warn(err);
            if (lodash_1.default.isFunction(callback)) {
                return callback(err);
            }
        }
        if (!setting) {
            try {
                const types = await models_1.TicketTypeModel.getTypes();
                const type = lodash_1.default.first(types);
                if (!type)
                    throw new Error('Invalid Type. Skipping.');
                if (!lodash_1.default.isObject(type) || lodash_1.default.isUndefined(type._id))
                    throw new Error('Invalid Type. Skipping.');
                const defaultTicketType = new models_1.SettingModel({
                    name: 'ticket:type:default',
                    value: type._id,
                });
                await defaultTicketType.save();
                if (typeof callback === 'function')
                    return callback();
            }
            catch (err) {
                logger_1.default.warn(err);
                if (lodash_1.default.isFunction(callback)) {
                    return callback(err);
                }
                return false;
            }
        }
        else {
            if (lodash_1.default.isFunction(callback)) {
                return callback();
            }
        }
    });
}
async function ticketPriorityDefaults(callback) {
    const priorities = [];
    const normal = new models_1.PriorityModel({
        name: 'Normal',
        migrationNum: 1,
        default: true,
    });
    const urgent = new models_1.PriorityModel({
        name: 'Urgent',
        migrationNum: 2,
        htmlColor: '#8e24aa',
        default: true,
    });
    const critical = new models_1.PriorityModel({
        name: 'Critical',
        migrationNum: 3,
        htmlColor: '#e65100',
        default: true,
    });
    priorities.push(normal);
    priorities.push(urgent);
    priorities.push(critical);
    priorities.forEach(async (item) => {
        try {
            const priority = await models_1.PriorityModel.findOne({ migrationNum: item.migrationNum });
            if (!priority)
                await item.save();
        }
        catch (err) {
            logger_1.default.error(`Error: ${err}`);
        }
    }, Error());
    return callback();
}
function normalizeTags(callback) {
    models_1.TicketTagModel.find({}, function (err, tags) {
        if (err)
            return callback(err);
        async_1.default.each(tags, function (tag, next) {
            tag.save(next);
        }, callback);
    });
}
function checkPriorities(callback) {
    let migrateP1 = false;
    let migrateP2 = false;
    let migrateP3 = false;
    async_1.default.parallel([
        function (done) {
            models_1.TicketModel.collection.countDocuments({ priority: 1 }).then(function (count) {
                migrateP1 = count > 0;
                return done();
            });
        },
        function (done) {
            models_1.TicketModel.collection.countDocuments({ priority: 2 }).then(function (count) {
                migrateP2 = count > 0;
                return done();
            });
        },
        function (done) {
            models_1.TicketModel.collection.countDocuments({ priority: 3 }).then(function (count) {
                migrateP3 = count > 0;
                return done();
            });
        },
    ], function () {
        const p1 = new Promise((resolve, reject) => {
            (async () => {
                if (!migrateP1)
                    return resolve();
                try {
                    const normal = await models_1.PriorityModel.getByMigrationNum(1);
                    if (!normal)
                        throw new Error('Invalid priority!');
                    logger_1.default.debug('Converting Priority: Normal');
                    const res = await models_1.TicketModel.collection
                        .updateMany({ priority: 1 }, { $set: { priority: normal._id } });
                    if (res && res.result) {
                        if (res.result.ok === 1) {
                            return resolve();
                        }
                        logger_1.default.warn(res.message);
                        return resolve(res.message);
                    }
                }
                catch (err) {
                    logger_1.default.warn(err.message);
                    return reject(err);
                }
            })();
        });
        const p2 = new Promise((resolve, reject) => {
            (async () => {
                if (!migrateP1)
                    return resolve();
                try {
                    const urgent = await models_1.PriorityModel.getByMigrationNum(2);
                    if (!urgent)
                        throw new Error('Invalid priority!');
                    logger_1.default.debug('Converting Priority: Urgent');
                    const res = await models_1.TicketModel.collection
                        .updateMany({ priority: 1 }, { $set: { priority: urgent._id } });
                    if (res && res.result) {
                        if (res.result.ok === 1) {
                            return resolve();
                        }
                        logger_1.default.warn(res.message);
                        return resolve(res.message);
                    }
                }
                catch (err) {
                    logger_1.default.warn(err.message);
                    return reject(err);
                }
            })();
        });
        const p3 = new Promise((resolve, reject) => {
            (async () => {
                if (!migrateP1)
                    return resolve();
                try {
                    const critical = await models_1.PriorityModel.getByMigrationNum(3);
                    if (!critical)
                        throw new Error('Invalid priority!');
                    logger_1.default.debug('Converting Priority: Critical');
                    const res = await models_1.TicketModel.collection
                        .updateMany({ priority: 1 }, { $set: { priority: critical._id } });
                    if (res && res.result) {
                        if (res.result.ok === 1) {
                            return resolve();
                        }
                        logger_1.default.warn(res.message);
                        return resolve(res.message);
                    }
                }
                catch (err) {
                    logger_1.default.warn(err.message);
                    return reject(err);
                }
            })();
        });
        Promise.all([p1, p2, p3]).then(() => {
            callback();
        }).catch(err => callback(err));
    });
}
async function addedDefaultPrioritiesToTicketTypes(callback) {
    try {
        let priorities = await models_1.PriorityModel.find({ default: true });
        priorities = lodash_1.default.sortBy(priorities, 'migrationNum');
        const types = await models_1.TicketTypeModel.getTypes();
        for (const type of types) {
            let prioritiesToAdd = [];
            if (!type.priorities || type.priorities.length < 1) {
                type.priorities = [];
                prioritiesToAdd = lodash_1.default.map(priorities, '_id');
            }
            if (prioritiesToAdd.length > 1) {
                type.priorities = lodash_1.default.concat(type.priorities, prioritiesToAdd);
                await type.save();
            }
        }
        return callback();
    }
    catch (err) {
        return callback(err);
    }
}
function mailTemplates(callback) {
    var newTicket = require('./json/mailer-new-ticket');
    var passwordReset = require('./json/mailer-password-reset');
    var templateSchema = require('../models/template');
    async_1.default.parallel([
        function (done) {
            templateSchema.findOne({ name: newTicket.name }, function (err, templates) {
                if (err)
                    return done(err);
                if (!templates || templates.length < 1) {
                    return templateSchema.create(newTicket, done);
                }
                return done();
            });
        },
        function (done) {
            templateSchema.findOne({ name: passwordReset.name }, function (err, templates) {
                if (err)
                    return done(err);
                if (!templates || templates.length < 1) {
                    return templateSchema.create(passwordReset, done);
                }
                return done();
            });
        },
    ], callback);
}
function elasticSearchConfToDB(callback) {
    const nconf = require('nconf');
    const elasticsearch = {
        enable: nconf.get('elasticsearch:enable') || false,
        host: nconf.get('elasticsearch:host') || 'http://localhost',
        port: nconf.get('elasticsearch:port') || 9200,
    };
    nconf.set('elasticsearch', {});
    async_1.default.parallel([
        function (done) {
            nconf.save(done);
        },
        function (done) {
            // if (!elasticsearch.enable) return done()
            models_1.SettingModel.getSettingByName('es:enable', function (err, setting) {
                if (err)
                    return done(err);
                if (!setting) {
                    models_1.SettingModel.create({
                        name: 'es:enable',
                        value: elasticsearch.enable,
                    }, done);
                }
                else
                    done();
            });
        },
        function (done) {
            if (!elasticsearch.host)
                elasticsearch.host = 'localhost';
            models_1.SettingModel.getSettingByName('es:host', function (err, setting) {
                if (err)
                    return done(err);
                if (!setting) {
                    models_1.SettingModel.create({
                        name: 'es:host',
                        value: elasticsearch.host,
                    }, done);
                }
                else
                    done();
            });
        },
        function (done) {
            if (!elasticsearch.port)
                return done();
            models_1.SettingModel.getSettingByName('es:port', function (err, setting) {
                if (err)
                    return done(err);
                if (!setting) {
                    models_1.SettingModel.create({
                        name: 'es:port',
                        value: elasticsearch.port,
                    }, done);
                }
                else
                    done();
            });
        },
    ], callback);
}
function installationID(callback) {
    const Chance = require('chance');
    const chance = new Chance();
    models_1.SettingModel.getSettingByName('gen:installid', function (err, setting) {
        if (err)
            return callback(err);
        if (!setting) {
            models_1.SettingModel.create({
                name: 'gen:installid',
                value: chance.guid(),
            }, callback);
        }
        else {
            return callback();
        }
    });
}
async function maintenanceModeDefault() {
    return new Promise((resolve, reject) => {
        ;
        (async () => {
            try {
                const setting = await models_1.SettingModel.getSettingByName('maintenanceMode:enable');
                if (!setting) {
                    await models_1.SettingModel.create({ name: 'maintenanceMode:enable', value: false });
                    return resolve();
                }
                else {
                    return resolve();
                }
            }
            catch (e) {
                return reject(e);
            }
        })();
    });
}
const init = function (callback) {
    logger_1.default.debug('Checking Default Settings...');
    (0, async_1.series)([
        function (done) {
            return createDirectories(done);
        },
        function (done) {
            return downloadWin32MongoDBTools(done);
        },
        function (done) {
            return rolesDefault(done);
        },
        function (done) {
            return defaultUserRole(done);
        },
        function (done) {
            return timezoneDefault(done);
        },
        function (done) {
            return ticketTypeSettingDefault(done);
        },
        function (done) {
            return ticketPriorityDefaults(done);
        },
        function (done) {
            return addedDefaultPrioritiesToTicketTypes(done);
        },
        function (done) {
            return checkPriorities(done);
        },
        function (done) {
            return normalizeTags(done);
        },
        function (done) {
            return mailTemplates(done);
        },
        function (done) {
            return elasticSearchConfToDB(done);
        },
        function (done) {
            return maintenanceModeDefault().then(() => {
                done();
            });
        },
        function (done) {
            return installationID(done);
        },
    ], function (err) {
        if (err)
            logger_1.default.warn(err);
        if (typeof callback === 'function')
            return callback();
    });
};
exports.init = init;
settingsDefaults.init = exports.init;
exports.default = settingsDefaults;
module.exports = settingsDefaults;
