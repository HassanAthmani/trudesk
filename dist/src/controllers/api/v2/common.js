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
 *  Updated:    2/14/19 12:30 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const crypto_1 = __importDefault(require("crypto"));
const moment_1 = __importDefault(require("moment"));
const package_json_1 = __importDefault(require("../../../../package.json"));
const logger_1 = __importDefault(require("../../../logger"));
const apiUtils_1 = __importDefault(require("../apiUtils"));
const models_1 = require("../../../models");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = __importDefault(require("../../../config"));
const releases_inmemory_1 = require("../../../memory/releases_inmemory");
const commonV2 = {};
commonV2.login = async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    const mfa = req.body.mfa;
    if (!username || !password)
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    try {
        const user = await models_1.UserModel.getByUsername(username);
        if (!user)
            return apiUtils_1.default.sendApiError(res, 401, 'Invalid Username/Password');
        if (!models_1.UserModel.validatePassword(password, user.password))
            return apiUtils_1.default.sendApiError(res, 401, 'Invalid Username/Password');
        if (user.hasL2Auth) {
            const auth = apiUtils_1.default.generateMFAToken(user._id);
            return apiUtils_1.default.sendApiSuccess(res, { uid: user._id, mfa: true, auth });
        }
        const hash = crypto_1.default.createHash('sha256');
        const session = await models_1.SessionModel.create({
            user: user._id,
            refreshToken: hash.update(user._id.toString()).digest('hex'),
            exp: (0, moment_1.default)()
                .utc()
                .add(96, 'hours')
                // .add(1, 'minutes')
                .toDate()
        });
        const cookie = {
            httpOnly: true,
            maxAge: 1000 * 60 * 60 * 24 * 365 // 1 year
            // maxAge: 1000 * 60 // 1 min
        };
        const tokens = await apiUtils_1.default.generateJWTToken(user, session);
        res.cookie('_rft_', tokens.refreshToken, cookie);
        // This is temporary to handle middleware.hasAuth() until we can handle passing the token to download links,
        // such as backups and to load /uploads static files.
        // req.logIn(user, err => {
        //   if (err) throw err
        return apiUtils_1.default.sendApiSuccess(res, tokens);
        // })
    }
    catch (e) {
        logger_1.default.warn(e);
        return apiUtils_1.default.sendApiError(res, 500, e.message);
    }
};
commonV2.logout = async (req, res) => {
    try {
        const rftJWT = req.cookies['_rft_'];
        if (!rftJWT)
            return apiUtils_1.default.sendApiSuccess(res);
        const decoded = await jsonwebtoken_1.default.verify(rftJWT, config_1.default.get('tokens:secret'));
        if (!decoded)
            return apiUtils_1.default.sendApiSuccess(res);
        const sessionId = decoded.s;
        await models_1.SessionModel.deleteOne({ _id: sessionId });
        res.cookie('_rft_', null, { maxAge: 0 });
        return apiUtils_1.default.sendApiSuccess(res);
    }
    catch (e) {
        logger_1.default.warn(e);
        return apiUtils_1.default.sendApiError(res, 401, e);
    }
};
commonV2.token = async (req, res) => {
    const refreshToken = req.cookies['_rft_'];
    if (!refreshToken)
        return apiUtils_1.default.sendApiSuccess(res);
    try {
        const decoded = jsonwebtoken_1.default.verify(refreshToken, config_1.default.get('tokens:secret'));
        if (!decoded || !decoded.s)
            return apiUtils_1.default.sendApiError(res, 401);
        const sessionId = decoded.s;
        let session = await models_1.SessionModel.findOne({ _id: sessionId });
        if (!session) {
            res.cookie('_rft_', null, { maxAge: 0 });
            return apiUtils_1.default.sendApiError(res, 401);
        }
        const expDate = new Date(session.exp);
        if (expDate < Date.now()) {
            await models_1.SessionModel.deleteOne({ _id: sessionId });
            res.cookie('_rft_', null, { maxAge: 0 });
            return apiUtils_1.default.sendApiError(res, 401);
        }
        // session.exp = moment()
        //   .utc()
        //   .add(96, 'hours')
        //   .toDate()
        const user = await models_1.UserModel.findOne({ _id: session.user });
        if (!user) {
            res.cookie('_rft_', null, { maxAge: 0 });
            await models_1.SessionModel.deleteOne({ _id: sessionId });
            return apiUtils_1.default.sendApiError(res, 401);
        }
        const tokens = await apiUtils_1.default.generateJWTToken(user, session);
        return apiUtils_1.default.sendApiSuccess(res, {
            token: tokens.token
        });
    }
    catch (e) {
        res.cookie('_rft_', null, { maxAge: 0 });
        return apiUtils_1.default.sendApiError(res, 500, e.message);
    }
};
commonV2.viewData = async (req, res) => {
    return apiUtils_1.default.sendApiSuccess(res, { viewdata: req.viewdata });
};
commonV2.getReleases = async (req, res) => {
    return apiUtils_1.default.sendApiSuccess(res, { releases: (0, releases_inmemory_1.getReleases)() });
};
commonV2.aboutStats = async (req, res) => {
    try {
        const stats = {
            version: package_json_1.default.version
        };
        stats.ticketCount = await models_1.TicketModel.countDocuments({ deleted: false });
        const obj = {
            limit: 99999999,
            page: 0,
            showDeleted: false
        };
        const requesters = await models_1.UserModel.getRequesters(obj);
        const agents = await models_1.UserModel.getAgents(obj);
        stats.requesterCount = requesters ? requesters.length : 0;
        stats.agentCount = agents ? agents.length : 0;
        return apiUtils_1.default.sendApiSuccess(res, { stats });
    }
    catch (e) {
        return apiUtils_1.default.sendApiError(res, e);
    }
};
module.exports = commonV2;
