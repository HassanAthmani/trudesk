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
 Created:    10/30/2018
 Updated:    7/23/22 12:22 PM
 Author:     Chris Brame
 **/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const lodash_1 = __importDefault(require("lodash"));
const mongoose_1 = require("mongoose");
const COLLECTION = 'role_order';
const schema = new mongoose_1.Schema({
    order: [mongoose_1.Types.ObjectId]
});
schema.static('getOrder', function (callback) {
    return new Promise((resolve, reject) => {
        (async () => {
            try {
                const result = await this.findOne({});
                if (typeof callback === 'function')
                    callback(null, result);
                return resolve(result);
            }
            catch (err) {
                if (typeof callback === 'function')
                    callback(err);
                return reject(err);
            }
        })();
    });
});
schema.static('getOrderLean', function (callback) {
    return this.findOne({})
        .lean()
        .exec(callback);
});
schema.method('updateOrder', function (order, callback) {
    return new Promise((resolve, reject) => {
        (async () => {
            this.order = order;
            try {
                this.order = order;
                const roleOrder = await this.save();
                if (typeof callback === 'function')
                    callback(null, roleOrder);
                return resolve(roleOrder);
            }
            catch (err) {
                if (typeof callback === 'function')
                    callback(err);
                return reject(err);
            }
        })();
    });
});
schema.method('getHierarchy', function (roleId) {
    const idx = lodash_1.default.findIndex(this.order, function (i) {
        return i.toString() === roleId.toString();
    });
    if (idx === -1)
        return [];
    if (idx === 0)
        return this.order;
    return lodash_1.default.drop(this.order, idx);
});
schema.method('removeFromOrder', function (_id, callback) {
    this.order = lodash_1.default.filter(this.order, function (o) {
        return o.toString() !== _id.toString();
    });
    this.save(callback);
});
const RoleOrderModel = (0, mongoose_1.model)(COLLECTION, schema, COLLECTION);
exports.default = RoleOrderModel;
module.exports = RoleOrderModel;
