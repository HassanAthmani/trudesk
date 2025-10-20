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
var NotificationModelClass_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationModelClass = exports.COLLECTION = void 0;
const typegoose_1 = require("@typegoose/typegoose");
const user_1 = require("./user");
exports.COLLECTION = "notification";
let NotificationModelClass = NotificationModelClass_1 = class NotificationModelClass {
    static async getNotification(id) {
        if (!id)
            throw new Error('Invalid Notification ID');
        return this.findOne({ _id: id }).exec();
    }
    static async findAllForUser(userId) {
        if (!userId)
            throw new Error('Invalid User ID');
        return this.find({ owner: userId }).sort({ created: -1 }).limit(100).exec();
    }
    static async getForUserWithLimit(userId) {
        if (!userId)
            throw new Error('Invalid User ID');
        return this.find({ owner: userId }).sort({ created: -1 }).limit(5).exec();
    }
    static async getCount(userId) {
        if (!userId)
            throw new Error('Invalid User ID');
        return this.countDocuments({ owner: userId }).exec();
    }
    static async getUnreadCount(userId) {
        if (!userId)
            throw new Error('Invalid User ID');
        return this.countDocuments({ owner: userId, unread: true }).exec();
    }
    static async clearNotifications(userId) {
        if (!userId)
            throw new Error('Invalid User ID');
        return this.deleteMany({ owner: userId }).exec();
    }
    markRead() {
        return new Promise(resolve => {
            this.unread = false;
            return resolve(true);
        });
    }
};
__decorate([
    (0, typegoose_1.prop)({ default: Date.now }),
    __metadata("design:type", Date)
], NotificationModelClass.prototype, "created", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true }),
    __metadata("design:type", String)
], NotificationModelClass.prototype, "title", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true }),
    __metadata("design:type", String)
], NotificationModelClass.prototype, "message", void 0);
__decorate([
    (0, typegoose_1.prop)(),
    __metadata("design:type", Number)
], NotificationModelClass.prototype, "type", void 0);
__decorate([
    (0, typegoose_1.prop)(),
    __metadata("design:type", Object)
], NotificationModelClass.prototype, "data", void 0);
__decorate([
    (0, typegoose_1.prop)({ default: true }),
    __metadata("design:type", Boolean)
], NotificationModelClass.prototype, "unread", void 0);
__decorate([
    (0, typegoose_1.prop)({ ref: () => user_1.UserModelClass }),
    __metadata("design:type", Object)
], NotificationModelClass.prototype, "owner", void 0);
NotificationModelClass = NotificationModelClass_1 = __decorate([
    (0, typegoose_1.modelOptions)({ options: { customName: exports.COLLECTION, allowMixed: typegoose_1.Severity.ALLOW } })
], NotificationModelClass);
exports.NotificationModelClass = NotificationModelClass;
