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
 *  Updated:    7/25/22 2:14 AM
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
var SettingModelClass_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingModelClass = void 0;
const typegoose_1 = require("@typegoose/typegoose");
const COLLECTION = 'settings';
let SettingModelClass = SettingModelClass_1 = class SettingModelClass {
    static async getSettings(callback) {
        const query = this.find({}).select('name value');
        if (typeof callback === 'function')
            return query.exec(callback);
        return query.exec();
    }
    static async getSettingByName(name, callback) {
        const query = this.findOne({ name });
        if (typeof callback === 'function')
            return query.exec(callback);
        return query.exec();
    }
    static async getSettingsByName(name, callback, select) {
        const query = this.findOne({ name });
        if (select)
            query.select(select);
        if (typeof callback === 'function')
            return query.exec(callback);
        return query.exec();
    }
};
__decorate([
    (0, typegoose_1.prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], SettingModelClass.prototype, "name", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true }),
    __metadata("design:type", Object)
], SettingModelClass.prototype, "value", void 0);
SettingModelClass = SettingModelClass_1 = __decorate([
    (0, typegoose_1.modelOptions)({ options: { customName: COLLECTION, allowMixed: typegoose_1.Severity.ALLOW } })
], SettingModelClass);
exports.SettingModelClass = SettingModelClass;
const SettingModel = (0, typegoose_1.getModelForClass)(SettingModelClass);
exports.default = SettingModel;
module.exports = SettingModel;
