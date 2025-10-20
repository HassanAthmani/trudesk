"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createChatWindow = exports.startConversation = void 0;
const axios_1 = __importDefault(require("api/axios"));
const startConversation = async function (owner, receiver, callback) {
    return new Promise((resolve, reject) => {
        if (owner === receiver) {
            if (typeof callback === 'function')
                return callback('Invalid Participants');
            return reject(new Error('Invalid Participants'));
        }
        axios_1.default
            .post('/api/v2/messages/conversations/start', {
            owner,
            participants: [owner, receiver]
        })
            .then(res => {
            if (typeof callback === 'function')
                return callback(null, res.data.conversation);
            return resolve(res.data.conversation);
        })
            .catch(err => {
            if (typeof callback === 'function')
                return callback(err);
            return reject(err);
        });
    });
};
exports.startConversation = startConversation;
const createChatWindow = async function (ownerId, receiverId, callback) {
    return new Promise((resolve, reject) => {
        (0, exports.startConversation)(ownerId, receiverId)
            .then(conversation => {
            axios_1.default
                .get(`/api/v2/messages/conversations/${conversation._id}`)
                .then(res => { })
                .catch(error => {
                if (typeof callback === 'function')
                    return callback(error);
                return reject(error);
            });
        })
            .catch(error => {
            if (typeof callback === 'function')
                return callback(error);
            return reject(error);
        });
    });
};
exports.createChatWindow = createChatWindow;
exports.default = { startConversation: exports.startConversation, createChatWindow: exports.createChatWindow };
