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
 *  Updated:    1/20/19 4:43 PM
 *  Copyright (c) 2014-2019. All rights reserved.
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
var TicketTagClass_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicketTagClass = void 0;
const typegoose_1 = require("@typegoose/typegoose");
const utils_1 = __importDefault(require("../helpers/utils"));
const COLLECTION = 'tags';
let TicketTagClass = TicketTagClass_1 = class TicketTagClass {
    static async getTag(id) {
        return this.findOne({ _id: id });
    }
    static async getTags() {
        return this.find({}).sort('normalized');
    }
    static async getTagsWithLimit(limit, page) {
        const query = this.find({}).sort('normalized');
        if (limit !== -1)
            query.limit(limit).skip(page * limit);
        return query.exec();
    }
    static async getTagByName(tagName) {
        return this.findOne({ name: tagName });
    }
    static async tagExist(tagName) {
        return this.countDocuments({ name: tagName });
    }
    static async getTagCount() {
        return this.countDocuments({}).lean();
    }
};
__decorate([
    (0, typegoose_1.prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], TicketTagClass.prototype, "name", void 0);
__decorate([
    (0, typegoose_1.prop)({ lowercase: true }),
    __metadata("design:type", String)
], TicketTagClass.prototype, "normalized", void 0);
TicketTagClass = TicketTagClass_1 = __decorate([
    (0, typegoose_1.pre)('save', function () {
        this.name = utils_1.default.sanitizeFieldPlainText(this.name.trim());
        this.normalized = utils_1.default.sanitizeFieldPlainText(this.name.toLowerCase().trim());
    }),
    (0, typegoose_1.modelOptions)({ options: { customName: COLLECTION } })
], TicketTagClass);
exports.TicketTagClass = TicketTagClass;
