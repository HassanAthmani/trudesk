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
var TicketTypeClass_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicketTypeClass = void 0;
const typegoose_1 = require("@typegoose/typegoose");
const lodash_1 = require("lodash");
const mongoose_autopopulate_1 = __importDefault(require("mongoose-autopopulate"));
const utils_1 = __importDefault(require("../helpers/utils"));
const ticketpriority_1 = require("./ticketpriority");
const COLLECTION = 'tickettypes';
let TicketTypeClass = TicketTypeClass_1 = class TicketTypeClass {
    // Statics
    static async getTypes() {
        return this.find({}).exec();
    }
    static async getType(id, callback) {
        const query = this.findOne({ _id: id });
        if (typeof callback === 'function')
            return query.exec(callback);
        return query.exec();
    }
    static async getTypeByName(name) {
        return this.findOne({ name: name }).exec();
    }
    // Methods
    async addPriority(priorityId) {
        return new Promise((resolve, reject) => {
            if (!priorityId)
                return reject({ message: 'Invalid priorityId' });
            if (!(0, lodash_1.isArray)(this.priorities)) {
                this.priorities = [];
            }
            this.priorities.push(priorityId);
            return resolve(this);
        });
    }
    async removePriority(priorityId) {
        return new Promise((resolve, __reject) => {
            if (!priorityId)
                return __reject({ message: 'Invalid priorityId' });
            this.priorities = (0, lodash_1.reject)(this.priorities, p => {
                if (!p)
                    return true;
                return p._id.toString() === priorityId.toString();
            });
            return resolve(this);
        });
    }
};
__decorate([
    (0, typegoose_1.prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], TicketTypeClass.prototype, "name", void 0);
__decorate([
    (0, typegoose_1.prop)({ ref: () => ticketpriority_1.TicketPriorityClass, autopopulate: true }),
    __metadata("design:type", Array)
], TicketTypeClass.prototype, "priorities", void 0);
TicketTypeClass = TicketTypeClass_1 = __decorate([
    (0, typegoose_1.pre)('save', function (next) {
        this.name = utils_1.default.sanitizeFieldPlainText(this.name.trim());
        return next();
    }),
    (0, typegoose_1.plugin)(mongoose_autopopulate_1.default),
    (0, typegoose_1.modelOptions)({ options: { customName: COLLECTION } })
], TicketTypeClass);
exports.TicketTypeClass = TicketTypeClass;
