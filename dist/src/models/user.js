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
 *  Updated:    7/24/22 2:27 AM
 *  Copyright (c) 2014-2022. All rights reserved.
 */
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var UserModelClass_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModelClass = void 0;
const typegoose_1 = require("@typegoose/typegoose");
const bcrypt_1 = __importDefault(require("bcrypt"));
const chance_1 = __importDefault(require("chance"));
const lodash_1 = __importDefault(require("lodash"));
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
const thirty_two_1 = __importDefault(require("thirty-two"));
const utils_1 = __importDefault(require("../helpers/utils"));
const COLLECTION = 'accounts';
const SALT_FACTOR = 10;
class UserPreferences {
}
__decorate([
    (0, typegoose_1.prop)({ default: false }),
    __metadata("design:type", Boolean)
], UserPreferences.prototype, "tourCompleted", void 0);
__decorate([
    (0, typegoose_1.prop)({ default: true }),
    __metadata("design:type", Boolean)
], UserPreferences.prototype, "autoRefreshTicketGrid", void 0);
__decorate([
    (0, typegoose_1.prop)({ default: [], type: String }),
    __metadata("design:type", Array)
], UserPreferences.prototype, "openChatWindows", void 0);
__decorate([
    (0, typegoose_1.prop)({ default: true }),
    __metadata("design:type", Boolean)
], UserPreferences.prototype, "keyboardShortcuts", void 0);
__decorate([
    (0, typegoose_1.prop)(),
    __metadata("design:type", String)
], UserPreferences.prototype, "timezone", void 0);
let UserModelClass = UserModelClass_1 = class UserModelClass {
    // ----- STATICS
    static validatePassword(password, dbPass) {
        return bcrypt_1.default.compareSync(password, dbPass);
    }
    static async getWithObject(obj) {
        if (!lodash_1.default.isObject(obj))
            throw new Error('Invalid Object (Must be of type Object) - UserModel.GetUserWithObject()');
        const limit = obj.limit || 10;
        const page = obj.page || 0;
        const search = obj.search || '';
        const query = this.find({}, '-password -resetPassHash -resetPassExpire')
            .sort({ fullname: 1 })
            .skip(page * limit);
        if (limit !== -1)
            query.limit(limit);
        if (!obj.showDeleted)
            query.where({ deleted: false });
        if (!lodash_1.default.isEmpty(search))
            query.where({ fullname: new RegExp(`^${search.toLowerCase()}`, 'i') });
        return query.exec();
    }
    static async getUser(oId) {
        if (!oId)
            throw new Error('Invalid Object Id (String | ObjectId)');
        return this.findOne({ _id: oId });
    }
    static async getByUsername(username) {
        if (!username)
            throw new Error('Invalid Username');
        return this.findOne({ username: new RegExp(`^${username}$`, 'i') }).select('+password +accessToken');
    }
    static async getByEmail(email) {
        if (!email)
            throw new Error('Invalid Email');
        return this.findOne({ email: email.toLowerCase() });
    }
    static async getUserByResetHash(resethash) {
        if (!resethash)
            throw new Error('Invalid ResetHash');
        return this.findOne({ resetPassHash: resethash, deleted: false }, '+resetPassHash +resetPassExpire');
    }
    static async getRequesters(obj) {
        const limit = obj.limit || 10;
        const page = obj.page || 0;
        const accounts = await this.find({}, '-password -resetPassHash -resetPassExpire');
        const requestersRoleIds = lodash_1.default.filter(accounts, (a) => {
            return !a.role?.isAdmin && !a.role?.isAgent;
        }).map((a) => {
            return a.role?._id;
        });
        const query = this.find({ role: { $in: requestersRoleIds } }, '-password -resetPassHash -resetPassExpire')
            .sort({ fullname: 1 })
            .skip(page * limit)
            .limit(limit);
        if (!obj.showDeleted)
            query.where({ deleted: false });
        return query.exec();
    }
    static async getAgents(obj) {
        const limit = obj.limit || 10;
        const page = obj.page || 0;
        const accounts = await this.find({});
        const agentRoleIds = lodash_1.default.filter(accounts, (a) => a.role?.isAgent).map((a) => a.role?._id);
        const query = this.find({ role: { $in: agentRoleIds } }, '-password -resetPassHash -resetPassExpire')
            .sort({ fullname: 1 })
            .skip(page * limit)
            .limit(limit);
        if (!obj.showDeleted)
            query.where({ deleted: false });
        return query.exec();
    }
    static async getAdmins(obj) {
        const limit = obj.limit || 10;
        const page = obj.page || 0;
        const accounts = await this.find({});
        const adminRoleIds = lodash_1.default.filter(accounts, (a) => a.role?.isAdmin).map((a) => a.role?._id);
        const query = this.find({ role: { $in: adminRoleIds } }, '-password -resetPassHash -resetPassExpire')
            .sort({ fullname: 1 })
            .skip(page * limit)
            .limit(limit);
        if (!obj.showDeleted)
            query.where({ deleted: false });
        return query.exec();
    }
    // ----- METHODS
    async generateL2Auth() {
        return new Promise((resolve, reject) => {
            if (lodash_1.default.isUndefined(this.tOTPKey) || lodash_1.default.isNull(this.tOTPKey)) {
                const chance = new chance_1.default();
                const genOTPKey = chance.string({
                    length: 7,
                    pool: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ23456789',
                });
                const base32GenOTPKey = thirty_two_1.default.encode(genOTPKey).toString().replace(/=/g, '');
                return resolve(base32GenOTPKey);
            }
            else {
                const error = new Error('FATAL: Key already assigned!');
                return reject(error);
            }
        });
    }
    async removeL2Auth() {
        delete this.tOTPKey;
        this.hasL2Auth = false;
        return this.save();
    }
    async softDelete() {
        return new Promise((resolve, reject) => {
            ;
            (async () => {
                try {
                    this.deleted = true;
                    await this.save();
                    return resolve(true);
                }
                catch (error) {
                    return reject(false);
                }
            })();
        });
    }
};
__decorate([
    (0, typegoose_1.prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], UserModelClass.prototype, "username", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true, select: false }),
    __metadata("design:type", String)
], UserModelClass.prototype, "password", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], UserModelClass.prototype, "email", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true, index: true }),
    __metadata("design:type", String)
], UserModelClass.prototype, "fullname", void 0);
__decorate([
    (0, typegoose_1.prop)(),
    __metadata("design:type", String)
], UserModelClass.prototype, "title", void 0);
__decorate([
    (0, typegoose_1.prop)(),
    __metadata("design:type", String)
], UserModelClass.prototype, "image", void 0);
__decorate([
    (0, typegoose_1.prop)(),
    __metadata("design:type", String)
], UserModelClass.prototype, "workNumber", void 0);
__decorate([
    (0, typegoose_1.prop)(),
    __metadata("design:type", String)
], UserModelClass.prototype, "mobileNumber", void 0);
__decorate([
    (0, typegoose_1.prop)(),
    __metadata("design:type", String)
], UserModelClass.prototype, "companyName", void 0);
__decorate([
    (0, typegoose_1.prop)(),
    __metadata("design:type", String)
], UserModelClass.prototype, "facebookUrl", void 0);
__decorate([
    (0, typegoose_1.prop)(),
    __metadata("design:type", String)
], UserModelClass.prototype, "linkedinUrl", void 0);
__decorate([
    (0, typegoose_1.prop)(),
    __metadata("design:type", String)
], UserModelClass.prototype, "twitterUrl", void 0);
__decorate([
    (0, typegoose_1.prop)({ ref: 'roles', required: true }),
    __metadata("design:type", Object)
], UserModelClass.prototype, "role", void 0);
__decorate([
    (0, typegoose_1.prop)({ select: false }),
    __metadata("design:type", String)
], UserModelClass.prototype, "resetPassHash", void 0);
__decorate([
    (0, typegoose_1.prop)({ select: false }),
    __metadata("design:type", Date)
], UserModelClass.prototype, "resetPassExpire", void 0);
__decorate([
    (0, typegoose_1.prop)({ select: false }),
    __metadata("design:type", String)
], UserModelClass.prototype, "tOTPKey", void 0);
__decorate([
    (0, typegoose_1.prop)({ select: false }),
    __metadata("design:type", String)
], UserModelClass.prototype, "tOTPPeriod", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true, default: false }),
    __metadata("design:type", Boolean)
], UserModelClass.prototype, "hasL2Auth", void 0);
__decorate([
    (0, typegoose_1.prop)({ sparse: true, select: false }),
    __metadata("design:type", String)
], UserModelClass.prototype, "accessToken", void 0);
__decorate([
    (0, typegoose_1.prop)({ _id: false }),
    __metadata("design:type", UserPreferences)
], UserModelClass.prototype, "preferences", void 0);
__decorate([
    (0, typegoose_1.prop)(),
    __metadata("design:type", Date)
], UserModelClass.prototype, "lastOnline", void 0);
__decorate([
    (0, typegoose_1.prop)(),
    __metadata("design:type", Boolean)
], UserModelClass.prototype, "deleted", void 0);
UserModelClass = UserModelClass_1 = __decorate([
    (0, typegoose_1.pre)(['findOne', 'find'], function () {
        this.populate('role', 'name description normalized _id grants');
    }),
    (0, typegoose_1.pre)('save', function (next) {
        // eslint-disable-next-line @typescript-eslint/no-this-alias
        const user = this;
        user.username = utils_1.default.applyMaxShortTextLength(utils_1.default.sanitizeFieldPlainText(user.username.toLowerCase().trim()));
        user.email = utils_1.default.sanitizeFieldPlainText(user.email.trim());
        if (user.fullname)
            user.fullname = utils_1.default.applyMaxShortTextLength(utils_1.default.sanitizeFieldPlainText(user.fullname.trim()));
        if (user.title)
            user.title = utils_1.default.applyMaxShortTextLength(utils_1.default.sanitizeFieldPlainText(user.title.trim()));
        if (!user.isModified('password')) {
            return next();
        }
        if (user.password.toString().length > 255)
            user.password = utils_1.default.applyMaxTextLength(user.password);
        bcrypt_1.default.genSalt(SALT_FACTOR, function (err, salt) {
            if (err)
                return next(err);
            bcrypt_1.default.hash(user.password, salt, function (err, hash) {
                if (err)
                    return next(err);
                user.password = hash;
                return next();
            });
        });
    }),
    (0, typegoose_1.modelOptions)({ options: { customName: COLLECTION } })
], UserModelClass);
exports.UserModelClass = UserModelClass;
