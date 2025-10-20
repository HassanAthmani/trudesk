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
var GroupModelClass_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GroupModelClass = void 0;
const typegoose_1 = require("@typegoose/typegoose");
const utils_1 = __importDefault(require("../helpers/utils"));
const user_1 = require("./user");
const COLLECTION = 'groups';
let GroupModelClass = GroupModelClass_1 = class GroupModelClass {
    static async getGroupByName(name) {
        if (!name)
            throw new Error('Invalid Group Name');
        return this.findOne({ name: name }).exec();
    }
    static async getGroupById(id) {
        return this.findOne({ _id: id }).exec();
    }
    static async getAllGroups() {
        return this.find({}).sort('name').exec();
    }
    static async getAllPublicGroups() {
        return this.find({ public: true }).sort('name').exec();
    }
    static async getAllGroupsOfUser(userId) {
        if (!userId)
            throw new Error('Invalid UserId');
        return this.find({ members: userId }).sort('name').exec();
    }
    static async getWithObject(obj) {
        const limit = obj.limit ? Number(obj.limit) : 100;
        const page = obj.page ? Number(obj.page) : 0;
        const userId = obj.userId;
        if (userId) {
            return this.find({ members: userId })
                .limit(limit)
                .skip(page * limit)
                .sort('name')
                .exec();
        }
        return this.find({})
            .limit(limit)
            .skip(page * limit)
            .sort('name')
            .exec();
    }
    static async getGroups(groupIds) {
        if (!groupIds)
            throw new Error('Invalid Array of Group IDs');
        return this.find({ _id: { $in: { groupIds } } }).sort('name');
    }
};
__decorate([
    (0, typegoose_1.prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], GroupModelClass.prototype, "name", void 0);
__decorate([
    (0, typegoose_1.prop)({ ref: () => user_1.UserModelClass, default: [] }),
    __metadata("design:type", Array)
], GroupModelClass.prototype, "members", void 0);
__decorate([
    (0, typegoose_1.prop)({ ref: () => user_1.UserModelClass, default: [] }),
    __metadata("design:type", Array)
], GroupModelClass.prototype, "sendMailTo", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true, default: false }),
    __metadata("design:type", Boolean)
], GroupModelClass.prototype, "public", void 0);
GroupModelClass = GroupModelClass_1 = __decorate([
    (0, typegoose_1.pre)(['find', 'findOne'], function () {
        this.populate('members', '_id username fullname email role preferences image title deleted').populate('sendMailTo', '_id username fullname email role preferences image title deleted');
    }),
    (0, typegoose_1.pre)('save', function (next) {
        this.name = utils_1.default.sanitizeFieldPlainText(this.name.trim());
        return next();
    }),
    (0, typegoose_1.modelOptions)({ options: { customName: COLLECTION } })
], GroupModelClass);
exports.GroupModelClass = GroupModelClass;
