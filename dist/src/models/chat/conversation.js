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
var ConversationModelClass_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConversationModelClass = void 0;
const typegoose_1 = require("@typegoose/typegoose");
const user_1 = require("../user");
const COLLECTION = 'conversations';
let UserConversationMeta = class UserConversationMeta {
};
__decorate([
    (0, typegoose_1.prop)({ required: true, ref: () => user_1.UserModelClass }),
    __metadata("design:type", Object)
], UserConversationMeta.prototype, "userId", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: Date }),
    __metadata("design:type", Date)
], UserConversationMeta.prototype, "joinedAt", void 0);
__decorate([
    (0, typegoose_1.prop)(),
    __metadata("design:type", Boolean)
], UserConversationMeta.prototype, "hasUnread", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: Date }),
    __metadata("design:type", Date)
], UserConversationMeta.prototype, "lastRead", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: Date }),
    __metadata("design:type", Date)
], UserConversationMeta.prototype, "deletedAt", void 0);
UserConversationMeta = __decorate([
    (0, typegoose_1.modelOptions)({ schemaOptions: { timestamps: true, _id: false } })
], UserConversationMeta);
// const UserConversationMetaModel = getModelForClass(UserConversationMeta)
let ConversationModelClass = ConversationModelClass_1 = class ConversationModelClass {
    static async getConversations(userId) {
        return new Promise((resolve, reject) => {
            ;
            (async () => {
                try {
                    const conversations = await this.find({ participants: { $size: 2, $all: userId } }).sort('-updatedAt').populate({
                        path: 'participants',
                        select: 'username fullname email title image lastOnline'
                    }).exec();
                    return resolve(conversations);
                }
                catch (err) {
                    return reject(err);
                }
            })();
        });
    }
    static async getConversationsWithLimit(userId, limit) {
        return new Promise((resolve, reject) => {
            ;
            (async () => {
                try {
                    const l = limit || 1000000;
                    const conversations = await this.find({ participants: userId })
                        .sort('-updatedAt')
                        .limit(l)
                        .populate({
                        path: 'participants',
                        select: 'username fullname email title image lastOnline'
                    }).exec();
                    return resolve(conversations);
                }
                catch (e) {
                    return reject(e);
                }
            })();
        });
    }
    static async getConversation(convoId) {
        return new Promise((resolve, reject) => {
            ;
            (async () => {
                try {
                    const conversation = await this.findOne({ _id: convoId })
                        .populate('participants', '_id username fullname email title image lastOnline').exec();
                    return resolve(conversation);
                }
                catch (e) {
                    return reject(e);
                }
            })();
        });
    }
};
__decorate([
    (0, typegoose_1.prop)(),
    __metadata("design:type", String)
], ConversationModelClass.prototype, "title", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: () => [UserConversationMeta] }),
    __metadata("design:type", Array)
], ConversationModelClass.prototype, "userMeta", void 0);
__decorate([
    (0, typegoose_1.prop)({ ref: () => user_1.UserModelClass }),
    __metadata("design:type", Array)
], ConversationModelClass.prototype, "participants", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true, default: Date.now }),
    __metadata("design:type", Date)
], ConversationModelClass.prototype, "createdAt", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true, default: Date.now }),
    __metadata("design:type", Date)
], ConversationModelClass.prototype, "updatedAt", void 0);
ConversationModelClass = ConversationModelClass_1 = __decorate([
    (0, typegoose_1.modelOptions)({ options: { customName: COLLECTION, allowMixed: typegoose_1.Severity.ALLOW } })
], ConversationModelClass);
exports.ConversationModelClass = ConversationModelClass;
