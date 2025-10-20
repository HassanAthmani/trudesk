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
 *  Updated:    7/27/22 12:50 AM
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
var TeamModelClass_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeamModelClass = void 0;
const typegoose_1 = require("@typegoose/typegoose");
const lodash_1 = __importDefault(require("lodash"));
const mongoose_autopopulate_1 = __importDefault(require("mongoose-autopopulate"));
const utils_1 = __importDefault(require("../helpers/utils"));
const user_1 = require("./user");
const COLLECTION = 'teams';
let TeamModelClass = TeamModelClass_1 = class TeamModelClass {
    // Statics
    static async getWithObject(obj) {
        if (!obj)
            throw new Error('Invalid Object - Team.getWithObject()');
        const limit = obj.limit || 10;
        const page = obj.page || 0;
        return this.find({})
            .skip(limit * page)
            .limit(limit)
            .sort('name')
            .populate('members')
            .exec();
    }
    static async getTeamByName(name) {
        if (!name)
            throw new Error('Invalid Team Name');
        return this.findOne({ normalized: name.toLowerCase() }).exec();
    }
    static async getTeam(id) {
        if (!id)
            throw new Error('Invalid TeamId');
        return this.findOne({ _id: id }).exec();
    }
    static async getTeams() {
        return this.find({}).sort('name').exec();
    }
    static async getTeamsByIds(ids) {
        return this.find({ _id: { $in: ids } })
            .sort('name')
            .exec();
    }
    static async getTeamsOfUser(userId) {
        if (!userId)
            throw new Error('Invalid UserId');
        return this.find({ members: userId }).sort('name').exec();
    }
    addMember(memberId) {
        return new Promise((resolve, reject) => {
            ;
            (async () => {
                if (lodash_1.default.isUndefined(memberId)) {
                    return reject(new Error('Invalid MemberId - TeamSchema.AddMember()'));
                }
                if (this.members === null)
                    this.members = [];
                this.members.push(memberId);
                this.members = lodash_1.default.uniq(this.members);
                return resolve(true);
            })();
        });
    }
    removeMember(memberId) {
        return new Promise((resolve, reject) => {
            ;
            (async () => {
                if (lodash_1.default.isUndefined(memberId))
                    return reject(new Error('Invalid MemberId - TeamSchema.AddMember()'));
                if (!isMember(this.members, memberId))
                    return resolve(false);
                this.members.splice(lodash_1.default.indexOf(this.members, lodash_1.default.find(this.members, { _id: memberId })), 1);
                this.members = lodash_1.default.uniq(this.members);
                return resolve(true);
            })();
        });
    }
    isMember(memberId) {
        return isMember(this.members, memberId);
    }
};
__decorate([
    (0, typegoose_1.prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], TeamModelClass.prototype, "name", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true, unique: true, lowercase: true }),
    __metadata("design:type", String)
], TeamModelClass.prototype, "normalized", void 0);
__decorate([
    (0, typegoose_1.prop)({ ref: () => user_1.UserModelClass, autopopulate: true }),
    __metadata("design:type", Array)
], TeamModelClass.prototype, "members", void 0);
TeamModelClass = TeamModelClass_1 = __decorate([
    (0, typegoose_1.plugin)(mongoose_autopopulate_1.default),
    (0, typegoose_1.pre)('validate', function () {
        this.normalized = utils_1.default.sanitizeFieldPlainText(this.name.trim().toLowerCase());
    }),
    (0, typegoose_1.pre)('save', function (next) {
        this.name = utils_1.default.sanitizeFieldPlainText(this.name.trim());
        return next();
    }),
    (0, typegoose_1.modelOptions)({ options: { customName: COLLECTION } })
], TeamModelClass);
exports.TeamModelClass = TeamModelClass;
const isMember = (members, id) => {
    const matches = lodash_1.default.filter(members, (value) => {
        if (value._id.toString() === id.toString())
            return value;
        return null;
    });
    return matches.length > 0;
};
