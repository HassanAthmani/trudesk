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
 *  Updated:    5/16/22 3:01 PM
 *  Copyright (c) 2014-2022. All rights reserved.
 */
// This is used to connect to MongoStore for express-session to destroy the sessions of users
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const logger_1 = __importDefault(require("../logger"));
const COLLECTION = 'sessions_jwt';
const SessionSchema = new mongoose_1.Schema({
    user: { type: mongoose_1.Schema.Types.ObjectId, ref: 'accounts' },
    expires: Date,
    session: String,
    refreshToken: String
}, { strict: false });
// SessionSchema.statics.getAllSessionUsers = async function () {}
SessionSchema.statics.getSession = async function (id) {
    return this.findOne({ id }).populate('user').exec();
};
SessionSchema.statics.getUserSessions = async function (userId) {
    return this.find({ user: userId }).populate('user').exec();
};
async function destroyUserSession(userId) {
    return new Promise((resolve, reject) => {
        ;
        (async () => {
            try {
                if (!userId)
                    return reject(new Error('Invalid User Id'));
                const userSessions = await SessionModel.find({});
                if (userSessions) {
                    for (const s of userSessions) {
                        const id = s._id;
                        const sessionObject = JSON.parse(s.session);
                        if (sessionObject.passport &&
                            sessionObject.passport.user &&
                            sessionObject.passport.user === userId.toString()) {
                            delete sessionObject.passport;
                            await SessionModel.findOneAndUpdate({ _id: id }, { session: JSON.stringify(sessionObject) });
                        }
                    }
                    return resolve();
                }
                else {
                    return resolve();
                }
            }
            catch (e) {
                logger_1.default.error(e);
                return reject(e);
            }
        })();
    });
}
SessionSchema.static('destroyUserSession', destroyUserSession);
SessionSchema.static('destroy', destroyUserSession);
const SessionModel = (0, mongoose_1.model)(COLLECTION, SessionSchema);
exports.default = SessionModel;
module.exports = SessionModel;
