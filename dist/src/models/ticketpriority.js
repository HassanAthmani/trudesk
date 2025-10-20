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
 *  Updated:    4/23/22 10:12 PM
 *  Copyright (c) 2014-2023. All rights reserved.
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
var TicketPriorityClass_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicketPriorityClass = void 0;
const typegoose_1 = require("@typegoose/typegoose");
const moment_1 = __importDefault(require("moment"));
require("moment-duration-format");
const utils_1 = __importDefault(require("../helpers/utils"));
const COLLECTION = 'priorities';
let TicketPriorityClass = TicketPriorityClass_1 = class TicketPriorityClass {
    // Virtuals
    get durationFormatted() {
        const momentDuration = moment_1.default.duration(this.overdueIn, 'minutes');
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        return momentDuration.format('Y [year], M [month], d [day], h [hour], m [min]', { trim: 'both' });
    }
    // Statics
    static async getPriorities() {
        return this.find({}).exec();
    }
    static async getPriority(id) {
        if (!id)
            throw new Error('Invalid Priority Id');
        return this.findOne({ _id: id }).exec();
    }
    static async getByMigrationNum(migrationNum) {
        if (!migrationNum)
            throw new Error('Invalid Migration Number');
        return this.findOne({ migrationNum: migrationNum }).exec();
    }
};
__decorate([
    (0, typegoose_1.prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], TicketPriorityClass.prototype, "name", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true, default: 2880 }),
    __metadata("design:type", Number)
], TicketPriorityClass.prototype, "overdueIn", void 0);
__decorate([
    (0, typegoose_1.prop)({ default: '#29b955' }),
    __metadata("design:type", String)
], TicketPriorityClass.prototype, "htmlColor", void 0);
__decorate([
    (0, typegoose_1.prop)({ index: true }),
    __metadata("design:type", Number)
], TicketPriorityClass.prototype, "migrationNum", void 0);
__decorate([
    (0, typegoose_1.prop)(),
    __metadata("design:type", Boolean)
], TicketPriorityClass.prototype, "default", void 0);
TicketPriorityClass = TicketPriorityClass_1 = __decorate([
    (0, typegoose_1.pre)('save', function (next) {
        this.name = utils_1.default.sanitizeFieldPlainText(this.name.trim());
        return next();
    }),
    (0, typegoose_1.modelOptions)({ options: { customName: COLLECTION }, schemaOptions: { toJSON: { virtuals: true } } })
], TicketPriorityClass);
exports.TicketPriorityClass = TicketPriorityClass;
