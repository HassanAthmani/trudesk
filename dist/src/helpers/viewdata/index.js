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
const async_1 = __importDefault(require("async"));
const lodash_1 = __importDefault(require("lodash"));
const logger_1 = __importDefault(require("../../logger"));
const moment_1 = __importDefault(require("moment"));
const models_1 = require("../../models");
const settingsUtil_1 = __importDefault(require("../../settings/settingsUtil"));
const buildsass_1 = __importDefault(require("../../sass/buildsass"));
const package_json_1 = __importDefault(require("../../../package.json"));
const permissions_1 = __importDefault(require("../../permissions"));
const config_1 = require("../../config");
const viewController = {};
const viewdata = {};
viewdata.users = {};
viewController.getData = function (request, cb) {
    async_1.default.parallel([
        function (callback) {
            if (global.env === 'development') {
                buildsass_1.default.build(callback);
            }
            else {
                return callback();
            }
        },
        function (callback) {
            viewdata.version = package_json_1.default.version;
            return callback();
        },
        function (callback) {
            async_1.default.parallel([
                function (done) {
                    models_1.SettingModel.getSettingByName('gen:timeFormat', function (err, setting) {
                        if (!err && setting && setting.value) {
                            viewdata.timeFormat = setting.value;
                        }
                        else {
                            viewdata.timeFormat = 'hh:mma';
                        }
                        return done();
                    });
                },
                function (done) {
                    models_1.SettingModel.getSettingByName('gen:shortDateFormat', function (err, setting) {
                        if (!err && setting && setting.value) {
                            viewdata.shortDateFormat = setting.value;
                        }
                        else {
                            viewdata.shortDateFormat = 'MM/DD/YYYY';
                        }
                        return done();
                    });
                },
                function (done) {
                    models_1.SettingModel.getSettingByName('gen:longDateFormat', function (err, setting) {
                        if (!err && setting && setting.value) {
                            viewdata.longDateFormat = setting.value;
                        }
                        else {
                            viewdata.longDateFormat = 'MMM DD, YYYY';
                        }
                        return done();
                    });
                },
            ], callback);
        },
        function (callback) {
            viewdata.ticketSettings = {};
            async_1.default.parallel([
                function (done) {
                    models_1.SettingModel.getSettingByName('playNewTicketSound:enable', function (err, setting) {
                        if (!err && setting && !lodash_1.default.isUndefined(setting.value)) {
                            viewdata.ticketSettings.playNewTicketSound = setting.value;
                        }
                        else {
                            viewdata.ticketSettings.playNewTicketSound = true;
                        }
                    });
                    return done();
                },
                function (done) {
                    models_1.SettingModel.getSettingByName('ticket:minlength:subject', function (err, setting) {
                        if (!err && setting && setting.value) {
                            viewdata.ticketSettings.minSubject = setting.value;
                        }
                        else {
                            viewdata.ticketSettings.minSubject = 10;
                        }
                        return done();
                    });
                },
                function (done) {
                    models_1.SettingModel.getSettingByName('ticket:minlength:issue', function (err, setting) {
                        if (!err && setting && setting.value) {
                            viewdata.ticketSettings.minIssue = setting.value;
                        }
                        else {
                            viewdata.ticketSettings.minIssue = 10;
                        }
                        return done();
                    });
                },
                function (done) {
                    models_1.SettingModel.getSettingByName('allowAgentUserTickets:enable', function (err, setting) {
                        if (!err && setting && setting.value) {
                            viewdata.ticketSettings.allowAgentUserTickets = setting.value;
                        }
                        else {
                            viewdata.ticketSettings.allowAgentUserTickets = false;
                        }
                        return done();
                    });
                },
            ], callback);
        },
        function (callback) {
            models_1.SettingModel.getSettingByName('gen:sitetitle', function (err, setting) {
                if (!err && setting && setting.value) {
                    viewdata.siteTitle = setting.value;
                }
                else {
                    viewdata.siteTitle = 'Trudesk';
                }
                return callback();
            });
        },
        function (callback) {
            viewdata.hostname = request.hostname;
            viewdata.hosturl = request.protocol + '://' + request.get('host');
            // If hosturl setting is not set. Let's set it.
            models_1.SettingModel.getSettingByName('gen:siteurl', function (err, setting) {
                if (!err && !setting) {
                    models_1.SettingModel.create({
                        name: 'gen:siteurl',
                        value: viewdata.hosturl,
                    }, function (err, setting) {
                        if (err)
                            return callback();
                        if (!global.TRUDESK_BASEURL)
                            global.TRUDESK_BASEURL = setting.value;
                        return callback();
                    });
                }
                else {
                    return callback();
                }
            });
        },
        function (callback) {
            models_1.SettingModel.getSettingByName('gen:timezone', function (err, timezone) {
                if (!err && timezone) {
                    viewdata.timezone = timezone.value;
                }
                else {
                    viewdata.timezone = 'America/New_York';
                }
                return callback();
            });
        },
        function (callback) {
            models_1.SettingModel.getSettingByName('gen:customlogo', function (err, hasCustomLogo) {
                viewdata.hasCustomLogo = !!(!err && hasCustomLogo && hasCustomLogo.value);
                if (!viewdata.hasCustomLogo) {
                    viewdata.logoImage = '/img/defaultLogoLight.png';
                    return callback();
                }
                models_1.SettingModel.getSettingByName('gen:customlogofilename', function (err, logoFileName) {
                    if (!err && logoFileName && !lodash_1.default.isUndefined(logoFileName.value)) {
                        viewdata.logoImage = '/assets/' + logoFileName.value;
                    }
                    else {
                        viewdata.logoImage = '/img/defaultLogoLight.png';
                    }
                    return callback();
                });
            });
        },
        function (callback) {
            models_1.SettingModel.getSettingByName('gen:custompagelogo', function (err, hasCustomPageLogo) {
                viewdata.hasCustomPageLogo = !!(!err && hasCustomPageLogo && hasCustomPageLogo.value);
                if (!viewdata.hasCustomPageLogo) {
                    viewdata.pageLogoImage = '/img/defaultLogoDark.png';
                    return callback();
                }
                models_1.SettingModel.getSettingByName('gen:custompagelogofilename', function (err, logoFileName) {
                    if (!err && logoFileName && !lodash_1.default.isUndefined(logoFileName.value)) {
                        viewdata.pageLogoImage = '/assets/' + logoFileName.value;
                    }
                    else {
                        viewdata.pageLogoImage = '/img/defaultLogoDark.png';
                    }
                    return callback();
                });
            });
        },
        async function () {
            try {
                const hasCustomFavicon = await models_1.SettingModel.getSettingByName('gen:customfavicon');
                viewdata.hasCustomFavicon = hasCustomFavicon && hasCustomFavicon.value === true;
                if (!viewdata.hasCustomFavicon) {
                    viewdata.favicon = '/img/favicon.ico';
                }
                else {
                    const faviconFilename = await models_1.SettingModel.getSettingByName('gen:customfaviconfilename');
                    if (faviconFilename && faviconFilename.value)
                        viewdata.favicon = `/assets/${faviconFilename.value}`;
                    else
                        viewdata.favicon = '/img/favicon.ico';
                }
            }
            catch (e) {
                viewdata.favicon = '/img/favicon.ico';
            }
        },
        function (callback) {
            viewController.getActiveNotice(function (err, data) {
                if (err)
                    return callback(err);
                viewdata.notice = data;
                viewdata.noticeCookieName = undefined;
                if (!lodash_1.default.isUndefined(data) && !lodash_1.default.isNull(data)) {
                    viewdata.noticeCookieName = data.name + '_' + (0, moment_1.default)(data.activeDate).format('MMMDDYYYY_HHmmss');
                }
                return callback();
            });
        },
        // function (callback) {
        //   viewController.getUserNotifications(request, function (err, data) {
        //     if (err) return callback(err)
        //
        //     viewdata.notifications.items = data
        //     return callback()
        //   })
        // },
        // function (callback) {
        //   viewController.getUnreadNotificationsCount(request, function (err, count) {
        //     if (err) return callback(err)
        //     viewdata.notifications.unreadCount = count
        //     return callback()
        //   })
        // },
        // function (callback) {
        //   viewController.getConversations(request, function (err, conversations) {
        //     if (err) return callback(err)
        //
        //     viewdata.conversations = conversations
        //
        //     return callback()
        //   })
        // },
        // function (callback) {
        //   viewController.getUsers(request, function (users) {
        //     viewdata.users = users
        //
        //     return callback()
        //   })
        // },
        // function (callback) {
        //   viewController.loggedInAccount(request, function (data) {
        //     viewdata.loggedInAccount = data
        //     return callback()
        //   })
        // },
        // function (callback) {
        //   viewController.getTeams(request, function (err, teams) {
        //     if (err) return callback(null, null)
        //
        //     viewdata.teams = teams
        //     return callback()
        //   })
        // },
        // function (callback) {
        //   viewController.getGroups(request, function (err, data) {
        //     if (err) return callback(null, null)
        //
        //     viewdata.groups = data
        //
        //     return callback()
        //   })
        // },
        // function (callback) {
        //   viewController.getTypes(request, function (err, data) {
        //     if (err) return callback()
        //
        //     viewdata.ticketTypes = data
        //
        //     return callback()
        //   })
        // },
        function (callback) {
            viewController.getDefaultTicketType(request, function (err, data) {
                if (err)
                    return callback();
                viewdata.defaultTicketType = data;
                return callback();
            });
        },
        // function (callback) {
        //   viewController.getPriorities(request, function (err, data) {
        //     if (err) return callback()
        //
        //     viewdata.priorities = data
        //
        //     return callback()
        //   })
        // },
        // function (callback) {
        //   viewController.getTags(request, function (err, data) {
        //     if (err) return callback()
        //
        //     viewdata.ticketTags = data
        //
        //     return callback()
        //   })
        // },
        // function (callback) {
        //   const roleSchmea = require('../../models/role')
        //   const roleOrder = require('../../models/roleorder')
        //   roleSchmea.getRoles(function (err, roles) {
        //     if (err) return callback(err)
        //
        //     roleOrder.getOrder(function (err, ro) {
        //       if (err) return callback(err)
        //
        //       viewdata.roles = roles
        //       viewdata.roleOrder = ro
        //
        //       return callback()
        //     })
        //   })
        // },
        // function (callback) {
        //   viewController.getShowTourSetting(request, function (err, data) {
        //     if (err) return callback(err)
        //
        //     viewdata.showTour = data
        //
        //     return callback()
        //   })
        // },
        function (callback) {
            viewController.getOverdueSetting(request, function (err, data) {
                if (err)
                    return callback(err);
                viewdata.showOverdue = data;
                return callback();
            });
        },
        function (callback) {
            settingsUtil_1.default.getSettings(function (err, res) {
                if (err)
                    return callback(err);
                viewdata.hasThirdParty = res.settings.hasThirdParty;
                return callback();
            });
        },
        function (callback) {
            settingsUtil_1.default.getSettings(function (err, res) {
                if (err)
                    return callback(err);
                viewdata.accountsPasswordComplexity = res.settings.accountsPasswordComplexity.value;
                return callback();
            });
        },
        function (callback) {
            viewController.getPluginsInfo(request, function (err, data) {
                if (err)
                    return callback(err);
                viewdata.plugins = data;
                return callback();
            });
        },
    ], function (err) {
        if (err) {
            logger_1.default.warn('Error: ' + err);
        }
        return cb(viewdata);
    });
};
viewController.getActiveNotice = function (callback) {
    models_1.NoticeModel.getActive(function (err, notice) {
        if (err) {
            logger_1.default.warn(err.message);
            return callback(err);
        }
        return callback(null, notice);
    });
};
viewController.getUserNotifications = function (request, callback) {
    models_1.NotificationModel.findAllForUser(request.user._id, function (err, data) {
        if (err) {
            logger_1.default.warn(err.message);
            return callback(err);
        }
        return callback(null, data);
    });
};
viewController.getUnreadNotificationsCount = function (request, callback) {
    models_1.NotificationModel.getUnreadCount(request.user._id, function (err, count) {
        if (err) {
            logger_1.default.warn(err.message);
            return callback(err);
        }
        return callback(null, count);
    });
};
viewController.getConversations = function (request, callback) {
    models_1.ConversationModel.getConversationsWithLimit(request.user._id, 10, function (err, conversations) {
        if (err) {
            logger_1.default.warn(err.message);
            return callback(err);
        }
        const convos = [];
        async_1.default.eachSeries(conversations, function (convo, done) {
            const c = convo.toObject();
            const userMeta = convo.userMeta[lodash_1.default.findIndex(convo.userMeta, function (item) {
                return item.userId.toString() === request.user._id.toString();
            })];
            if (!lodash_1.default.isUndefined(userMeta) && !lodash_1.default.isUndefined(userMeta.deletedAt) && userMeta.deletedAt > convo.updatedAt) {
                return done();
            }
            models_1.MessageModel.getMostRecentMessage(c._id, function (err, rm) {
                if (err)
                    return done(err);
                lodash_1.default.each(c.participants, function (p) {
                    if (p._id.toString() !== request.user._id.toString()) {
                        c.partner = p;
                    }
                });
                rm = lodash_1.default.first(rm);
                if (!lodash_1.default.isUndefined(rm)) {
                    if (String(c.partner._id) === String(rm.owner._id)) {
                        c.recentMessage = c.partner.fullname + ': ' + rm.body;
                    }
                    else {
                        c.recentMessage = 'You: ' + rm.body;
                    }
                }
                else {
                    c.recentMessage = 'New Conversation';
                }
                convos.push(c);
                return done();
            });
        }, function (err) {
            return callback(err, convos);
        });
    });
};
viewController.getUsers = async (request, callback) => {
    if (request.user.role.isAdmin || request.user.role.isAgent) {
        try {
            const users = await models_1.UserModel.find({});
            if (!users)
                throw new Error('Unable to find any users...');
            let u = lodash_1.default.reject(users, function (u) {
                return u.deleted === true;
            });
            u.password = null;
            u.role = null;
            u.resetPassHash = null;
            u.resetPassExpire = null;
            u.accessToken = null;
            u.iOSDeviceTokens = null;
            u.preferences = null;
            u.tOTPKey = null;
            u = lodash_1.default.sortBy(u, 'fullname');
            return callback(u);
        }
        catch (e) {
            logger_1.default.warn(e);
            if (typeof callback === 'function')
                return callback(e);
        }
    }
    else {
        models_1.GroupModel.getAllGroupsOfUser(request.user._id, function (err, groups) {
            if (err)
                return callback(err);
            let users = lodash_1.default.map(groups, function (g) {
                return lodash_1.default.map(g.members, function (m) {
                    const mFiltered = m;
                    m.password = null;
                    m.role = null;
                    m.resetPassHash = null;
                    m.resetPassExpire = null;
                    m.accessToken = null;
                    m.iOSDeviceTokens = null;
                    m.preferences = null;
                    m.tOTPKey = null;
                    return mFiltered;
                });
            });
            users = lodash_1.default.chain(users)
                .flattenDeep()
                .uniqBy(function (i) {
                return i._id;
            })
                .sortBy('fullname')
                .value();
            return callback(users);
        });
    }
};
viewController.loggedInAccount = async function (request, callback) {
    try {
        const user = await models_1.UserModel.getUser(request.user._id);
        return callback(null, user);
    }
    catch (e) {
        logger_1.default.warn(e);
        return callback(e);
    }
};
viewController.getTeams = function (request, callback) {
    return models_1.TeamModel.getTeams(callback);
};
viewController.getGroups = function (request, callback) {
    if (request.user.role.isAdmin || request.user.role.isAgent) {
        models_1.DepartmentModel.getDepartmentGroupsOfUser(request.user._id, function (err, groups) {
            if (err) {
                logger_1.default.debug(err);
                return callback(err);
            }
            return callback(null, groups);
        });
    }
    else {
        models_1.GroupModel.getAllGroupsOfUserNoPopulate(request.user._id, function (err, data) {
            if (err) {
                logger_1.default.debug(err);
                return callback(err);
            }
            if (permissions_1.default.canThis(request.user.role, 'ticket:public')) {
                models_1.GroupModel.getAllPublicGroups(function (err, groups) {
                    if (err) {
                        logger_1.default.debug(err);
                        return callback(err);
                    }
                    data = data.concat(groups);
                    return callback(null, data);
                });
            }
            else {
                return callback(null, data);
            }
        });
    }
};
viewController.getTypes = function (request, callback) {
    models_1.TicketTypeModel.getTypes(function (err, data) {
        if (err) {
            logger_1.default.debug(err);
            return callback(err);
        }
        return callback(null, data);
    });
};
viewController.getDefaultTicketType = function (request, callback) {
    models_1.SettingModel.getSettingByName('ticket:type:default', function (err, defaultType) {
        if (err) {
            logger_1.default.debug('Error viewController:getDefaultTicketType: ', err);
            return callback(err);
        }
        models_1.TicketTypeModel.getType(defaultType.value, function (err, type) {
            if (err) {
                logger_1.default.debug('Error viewController:getDefaultTicketType: ', err);
                return callback(err);
            }
            return callback(null, type);
        });
    });
};
viewController.getPriorities = function (request, callback) {
    models_1.PriorityModel.getPriorities(function (err, priorities) {
        if (err) {
            logger_1.default.debug('Error viewController:getPriorities: ' + err);
            return callback(err);
        }
        priorities = lodash_1.default.sortBy(priorities, ['migrationNum', 'name']);
        return callback(null, priorities);
    });
};
viewController.getTags = function (request, callback) {
    models_1.TicketTagsModel.getTags(function (err, data) {
        if (err) {
            logger_1.default.debug(err);
            return callback(err);
        }
        // data = _.sortBy(data, 'name');
        return callback(null, data);
    });
};
viewController.getOverdueSetting = function (request, callback) {
    models_1.SettingModel.getSettingByName('showOverdueTickets:enable', function (err, data) {
        if (err) {
            logger_1.default.debug(err);
            return callback(null, true);
        }
        if (lodash_1.default.isNull(data))
            return callback(null, true);
        return callback(null, data.value);
    });
};
viewController.getShowTourSetting = async function (request, callback) {
    if (!request.user)
        return callback('Invalid User');
    try {
        models_1.SettingModel.getSettingByName('showTour:enable', async function (err, data) {
            if (err) {
                logger_1.default.debug(err);
                return callback(null, true);
            }
            if (!lodash_1.default.isNull(data) && !lodash_1.default.isUndefined(data) && data === false) {
                return callback(null, true);
            }
            const user = await models_1.UserModel.getUser(request.user._id);
            let hasTourCompleted = false;
            if (user.preferences.tourCompleted) {
                hasTourCompleted = user.preferences.tourCompleted;
            }
            if (hasTourCompleted)
                return callback(null, false);
            if (lodash_1.default.isNull(data))
                return callback(null, true);
            return callback(null, data.value);
        });
    }
    catch (e) {
        logger_1.default.warn(e);
        return callback(e);
    }
};
viewController.getPluginsInfo = function (request, callback) {
    // Load Plugin routes
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const dive = require('dive');
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const path = require('path');
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const fs = require('fs');
    const pluginDir = path.resolve((0, config_1.trudeskRoot)(), 'plugins');
    if (!fs.existsSync(pluginDir))
        fs.mkdirSync(pluginDir);
    const plugins = [];
    dive(pluginDir, { directories: true, files: false, recursive: false }, function (err, dir) {
        if (err)
            throw err;
        delete require.cache[require.resolve(path.join(dir, '/plugin.json'))];
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        const pluginPackage = require(path.join(dir, '/plugin.json'));
        plugins.push(pluginPackage);
    }, function () {
        return callback(null, lodash_1.default.sortBy(plugins, 'name'));
    });
};
module.exports = viewController;
exports.default = viewController;
