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
 *  Updated:    7/23/22 4:47 AM
 *  Copyright (c) 2014-2022. All rights reserved.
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
exports.ensurel2Auth = void 0;
const jwt = __importStar(require("jsonwebtoken"));
const _ = __importStar(require("lodash"));
const mongoose_1 = __importDefault(require("mongoose"));
const passport_1 = __importDefault(require("passport"));
const config_1 = __importDefault(require("../config"));
const database_1 = require("../database");
const csrf_td_1 = __importDefault(require("../dependencies/csrf-td"));
const viewdata_1 = __importDefault(require("../helpers/viewdata"));
const logger_1 = __importDefault(require("../logger"));
const models_1 = require("../models");
const permissions_1 = __importDefault(require("../permissions"));
const middleware = {};
middleware.db = (req, res, next) => {
    if (mongoose_1.default.connection.readyState !== 1) {
        logger_1.default.warn('MongoDB ReadyState = ' + mongoose_1.default.connection.readyState);
        (0, database_1.init)(function (e, database) {
            if (e) {
                return res.status(503).send();
            }
            return (req.db = database);
        });
    }
    return next();
};
const ensurel2Auth = function (req, res, next) {
    if (req.session.l2auth === 'totp') {
        if (req.user) {
            if (req.user.role !== 'user') {
                return res.redirect('/dashboard');
            }
            return res.redirect('/tickets');
        }
        return next();
    }
    return res.redirect('/l2auth');
};
exports.ensurel2Auth = ensurel2Auth;
middleware.ensurel2Auth = exports.ensurel2Auth;
middleware.redirectToDashboardIfLoggedIn = (req, res, next) => {
    if (req.user) {
        if (req.user.hasL2Auth) {
            return (0, exports.ensurel2Auth)(req, res, next);
        }
        if (!req.user.role.isAdmin || !req.user.role.isAgent) {
            return res.redirect('/tickets');
        }
        return res.redirect('/dashboard');
    }
    return next();
};
middleware.redirectToLogin = function (req, res, next) {
    if (!req.user) {
        if (!_.isUndefined(req.session)) {
            req.session.redirectUrl = req.url;
        }
        return res.redirect('/');
    }
    if (req.user.deleted) {
        req.logout(function () {
            req.session.l2auth = null;
            req.session.destroy();
            return res.redirect('/');
        });
    }
    if (req.user.hasL2Auth) {
        if (req.session.l2auth !== 'totp') {
            return res.redirect('/');
        }
    }
    return next();
};
middleware.redirectIfUser = function (req, res, next) {
    if (!req.user) {
        if (!_.isUndefined(req.session)) {
            res.session.redirectUrl = req.url;
        }
        return res.redirect('/');
    }
    if (!req.user.role.isAdmin && !req.user.role.isAgent) {
        return res.redirect(301, '/tickets');
    }
    return next();
};
// Common
middleware.loadCommonData = function (req, _res, next) {
    viewdata_1.default.getData(req, function (data) {
        data.csrfToken = req.csrfToken;
        req.viewdata = data;
        return next();
    });
};
middleware.cache = function (seconds) {
    return function (_req, res, next) {
        res.setHeader('Cache-Control', 'public, max-age=' + seconds);
        next();
    };
};
middleware.checkCaptcha = function (req, res, next) {
    const postData = req.body;
    if (postData === undefined) {
        return res.status(400).json({ success: false, error: 'Invalid Captcha' });
    }
    const captcha = postData.captcha;
    const captchaValue = req.session.captcha;
    if (captchaValue === undefined) {
        return res.status(400).json({ success: false, error: 'Invalid Captcha' });
    }
    if (captchaValue.toString() !== captcha.toString()) {
        return res.status(400).json({ success: false, error: 'Invalid Captcha' });
    }
    return next();
};
middleware.checkOrigin = function (req, res, next) {
    let origin = req.headers.origin;
    const host = req.headers.host;
    // Firefox Hack - Firefox Bug 1341689 & 1424076
    // Trudesk Bug #26
    // TODO: Fix this once Firefox fixes its Origin Header in same-origin POST request.
    if (!origin) {
        origin = host;
    }
    else
        origin = origin.replace(/^https?:\/\//, '');
    if (origin !== host) {
        return res.status(400).json({ success: false, error: 'Invalid Origin!' });
    }
    return next();
};
// API
middleware.api = async function (req, res, next) {
    const accessToken = req.headers.accesstoken;
    if (_.isUndefined(accessToken) || _.isNull(accessToken)) {
        const user = req.user;
        if (_.isUndefined(user) || _.isNull(user))
            return res.status(401).json({ error: 'Invalid Access Token' });
        return next();
    }
    try {
        const user = await models_1.UserModel.find({
            accessToken,
            deleted: false,
        }, '+password');
        if (!user)
            return res.status(401).json({ error: 'Invalid Access Token' });
        req.user = user;
        return next();
    }
    catch (err) {
        return res.status(401).json({ error: err.message });
    }
};
middleware.apiv2 = function (req, res, next) {
    // ByPass auth if user is set through session
    if (req.user)
        return next();
    passport_1.default.authenticate('jwt', { session: true }, function (err, user) {
        if (err && err.type === 'exp')
            return res.status(401).json({ success: false, error: { type: 'exp', message: 'invalid_token' } });
        if (err)
            logger_1.default.debug(err);
        if (err || !user)
            return res.status(401).json({ success: false, error: 'Invalid Authentication Token' });
        if (user) {
            req.user = user;
            return next();
        }
        return res.status(500).json({ success: false, error: 'Unknown Error Occurred' });
    })(req, res, next);
};
middleware.hasAuth = async (req, res, next) => {
    const refreshToken = req.cookies['_rft_'];
    if (!refreshToken)
        return res.status(401).json({ success: false, error: 'Invalid Authentication Token' });
    const decoded = jwt.verify(refreshToken, config_1.default.get('tokens:secret'));
    if (!decoded || !decoded.s)
        return res.status(401).json({ success: false, error: 'Invalid Authentication Token' });
    const sessionId = decoded.s;
    try {
        const session = await models_1.SessionModel.findOne({ _id: sessionId });
        if (!session) {
            res.cookie('_rft_', null, { maxAge: 0 });
            return res.status(401);
        }
        const expDate = new Date(session.exp);
        if (expDate < new Date()) {
            await models_1.SessionModel.deleteOne({ _id: sessionId });
            res.cookie('_rft_', null, { maxAge: 0 });
            return res.status(401);
        }
        const user = await models_1.UserModel.findOne({ _id: session.user });
        if (!user) {
            await models_1.SessionModel.deleteOne({ _id: sessionId });
            res.cookie('_rft_', null, { maxAge: 0 });
            return res.status(401);
        }
        req.user = user;
        return next();
    }
    catch (e) {
        // eslint-disable-next-line no-console
        console.log(e);
        res.cookie('_rft_', null, { maxAge: 0 });
        return res.status(401).json({ success: false, error: 'Invalid Authentication Token' });
    }
};
middleware.canUser = function (action) {
    return function (req, res, next) {
        if (!req.user || typeof (req.user) !== 'object')
            return res.status(401).json({ success: false, error: 'Not Authorized for this API call.' });
        const perm = permissions_1.default.canThis(req.user.role._id, action);
        if (perm)
            return next();
        return res.status(401).json({ success: false, error: 'Not Authorized for this API call.' });
    };
};
middleware.isAdmin = function (req, res, next) {
    const roles = global.roles;
    const role = _.find(roles, (role) => role._id.toString() === req.user.role._id.toString());
    if (role) {
        role.isAdmin = role.grants.indexOf('admin:*') !== -1;
        if (role.isAdmin)
            return next();
    }
    return res.status(401).json({ success: false, error: 'Not Authorized for this API call.' });
};
middleware.isAgentOrAdmin = function (req, res, next) {
    const role = _.find(global.roles, (role) => role._id.toString() === req.user.role._id.toString());
    if (role) {
        role.isAdmin = role.grants.indexOf('admin:*') !== -1;
        role.isAgent = role.grants.indexOf('agent:*') !== -1;
        if (role.isAgent || role.isAdmin)
            return next();
    }
    return res.status(401).json({ success: false, error: 'Not Authorized for this API call.' });
};
middleware.isAgent = function (req, res, next) {
    const role = _.find(global.roles, { _id: req.user.role._id });
    if (role) {
        role.isAgent = role.grants.indexOf('agent:*') !== -1;
        if (role.isAgent)
            return next();
    }
    return res.status(401).json({ success: false, error: 'Not Authorized for this API call.' });
};
middleware.isSupport = middleware.isAgent;
middleware.csrfCheck = function (req, res, next) {
    csrf_td_1.default.init();
    return csrf_td_1.default.middleware(req, res, next);
};
module.exports = middleware;
exports.default = middleware;
