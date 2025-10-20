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
 Created:    11/1/2018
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
const lodash_1 = __importDefault(require("lodash"));
const mongoose = __importStar(require("mongoose"));
const utils_1 = __importDefault(require("../helpers/utils"));
const models_1 = require("../models");
const models_2 = require("../models");
var COLLECTION = 'departments';
var departmentSchema = mongoose.Schema({
    name: { type: String, required: true, unique: true },
    normalized: { type: String },
    teams: [{ type: mongoose.Schema.Types.ObjectId, ref: 'teams', autopopulate: true }],
    allGroups: { type: Boolean, default: false },
    publicGroups: { type: Boolean, default: false },
    groups: [{ type: mongoose.Schema.Types.ObjectId, ref: 'groups', autopopulate: true }],
});
departmentSchema.plugin(require('mongoose-autopopulate'));
departmentSchema.pre('save', function (next) {
    this.name = utils_1.default.sanitizeFieldPlainText(this.name.trim());
    this.normalized = utils_1.default.sanitizeFieldPlainText(this.name.trim().toLowerCase());
    return next();
});
departmentSchema.statics.getDepartmentsByTeam = function (teamIds, callback) {
    return this.model(COLLECTION)
        .find({ teams: { $in: teamIds } })
        .exec(callback);
};
departmentSchema.statics.getUserDepartments = async function (userId, callback) {
    const self = this;
    return new Promise((resolve, reject) => {
        ;
        (async () => {
            try {
                const teams = await models_1.TeamModel.getTeamsOfUser(userId);
                const exec = self.model(COLLECTION).find({ teams: { $in: teams } });
                if (typeof callback === 'function') {
                    return exec.exec(callback);
                }
                const departments = await exec.exec();
                return resolve(departments);
            }
            catch (e) {
                return reject(e);
            }
        })();
    });
};
departmentSchema.statics.getDepartmentGroupsOfUser = function (userId, callback) {
    const self = this;
    return new Promise((resolve, reject) => {
        ;
        (async () => {
            try {
                const teams = await models_1.TeamModel.getTeamsOfUser(userId);
                const departments = await self.model(COLLECTION).find({ teams: { $in: teams } });
                const hasAllGroups = lodash_1.default.some(departments, { allGroups: true });
                const hasPublicGroups = lodash_1.default.some(departments, { publicGroups: true });
                if (hasAllGroups) {
                    const allGroups = await models_2.GroupModel.getAllGroups();
                    if (typeof callback === 'function')
                        return callback(null, allGroups);
                    return resolve(allGroups);
                }
                else if (hasPublicGroups) {
                    const publicGroups = await models_2.GroupModel.getAllPublicGroups();
                    const mapped = departments.map((department) => {
                        return department.groups;
                    });
                    let merged = lodash_1.default.concat(publicGroups, mapped);
                    merged = lodash_1.default.flattenDeep(merged);
                    merged = lodash_1.default.uniqBy(merged, (i) => {
                        return i._id;
                    });
                    if (typeof callback === 'function')
                        return callback(null, merged);
                    return resolve(merged);
                }
                else {
                    const groups = lodash_1.default.flattenDeep(departments.map(function (department) {
                        return department.groups;
                    }));
                    if (typeof callback === 'function')
                        return callback(null, groups);
                    return resolve(groups);
                }
            }
            catch (error) {
                if (typeof callback === 'function')
                    return callback(error);
                return reject(error);
            }
        })();
    });
};
departmentSchema.statics.getDepartmentsByGroup = function (groupId, callback) {
    var self = this;
    return self
        .model(COLLECTION)
        .find({ $or: [{ groups: groupId }, { allGroups: true }] })
        .exec(callback);
};
module.exports = mongoose.model(COLLECTION, departmentSchema);
