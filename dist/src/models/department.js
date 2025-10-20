"use strict";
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
var DepartmentModelClass_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DepartmentModelClass = void 0;
const typegoose_1 = require("@typegoose/typegoose");
const lodash_1 = __importDefault(require("lodash"));
const mongoose_autopopulate_1 = __importDefault(require("mongoose-autopopulate"));
const utils_1 = __importDefault(require("../helpers/utils"));
const group_1 = require("./group");
const index_1 = require("./index");
const team_1 = require("./team");
const COLLECTION = 'departments';
let DepartmentModelClass = DepartmentModelClass_1 = class DepartmentModelClass {
    static async getDepartmentsByTeam(teamIds) {
        return this.find({ teams: { $in: teamIds } }).exec();
    }
    static async getUserDepartments(userId) {
        return new Promise((resolve, reject) => {
            ;
            (async () => {
                try {
                    const teams = await index_1.TeamModel.getTeamsOfUser(userId);
                    const departments = await this.find({ teams: { $in: teams } }).exec();
                    return resolve(departments);
                }
                catch (err) {
                    return reject(err);
                }
            })();
        });
    }
    static async getDepartmentGroupsOfUser(userId) {
        const teams = await index_1.TeamModel.getTeamsOfUser(userId);
        const departments = await this.find({ teams: { $in: teams } });
        const hasAllGroups = lodash_1.default.some(departments, { allGroups: true });
        const hasPublicGroups = lodash_1.default.some(departments, { publicGroups: true });
        if (hasAllGroups) {
            return await index_1.GroupModel.getAllGroups();
        }
        else if (hasPublicGroups) {
            const publicGroups = await index_1.GroupModel.getAllPublicGroups();
            const mapped = lodash_1.default.flatMapDeep(departments, (department) => department.groups);
            let merged = lodash_1.default.concat(publicGroups, mapped);
            merged = lodash_1.default.flattenDeep(merged);
            merged = lodash_1.default.uniqBy(merged, (i) => i?._id);
            return merged;
        }
        else {
            return lodash_1.default.flattenDeep(departments.map((department) => department.groups));
        }
    }
    static async getDepartmentsByGroup(groupId) {
        return this.find({ $or: [{ groups: groupId }, { allGroups: true }] }).exec();
    }
};
__decorate([
    (0, typegoose_1.prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], DepartmentModelClass.prototype, "name", void 0);
__decorate([
    (0, typegoose_1.prop)({ unique: true }),
    __metadata("design:type", String)
], DepartmentModelClass.prototype, "normalized", void 0);
__decorate([
    (0, typegoose_1.prop)({ ref: () => team_1.TeamModelClass, autopopulate: true }),
    __metadata("design:type", Array)
], DepartmentModelClass.prototype, "teams", void 0);
__decorate([
    (0, typegoose_1.prop)({ default: false }),
    __metadata("design:type", Boolean)
], DepartmentModelClass.prototype, "allGroups", void 0);
__decorate([
    (0, typegoose_1.prop)({ default: false }),
    __metadata("design:type", Boolean)
], DepartmentModelClass.prototype, "publicGroups", void 0);
__decorate([
    (0, typegoose_1.prop)({ ref: () => group_1.GroupModelClass, autopopulate: true }),
    __metadata("design:type", Array)
], DepartmentModelClass.prototype, "groups", void 0);
DepartmentModelClass = DepartmentModelClass_1 = __decorate([
    (0, typegoose_1.plugin)(mongoose_autopopulate_1.default),
    (0, typegoose_1.pre)('save', function (next) {
        this.name = utils_1.default.sanitizeFieldPlainText(this.name.trim());
        this.normalized = utils_1.default.sanitizeFieldPlainText(this.name.trim().toLowerCase());
        return next();
    }),
    (0, typegoose_1.modelOptions)({ options: { customName: COLLECTION } })
], DepartmentModelClass);
exports.DepartmentModelClass = DepartmentModelClass;
