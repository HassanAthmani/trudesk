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
 Created:    10/28/2018
 Author:     Chris Brame

 **/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoleModel = exports.COLLECTION = void 0;
const lodash_1 = __importDefault(require("lodash"));
const mongoose_1 = require("mongoose");
const mongoose_lean_virtuals_1 = __importDefault(require("mongoose-lean-virtuals"));
const utils_1 = __importDefault(require("../helpers/utils"));
exports.COLLECTION = 'roles';
const roleSchema = new mongoose_1.Schema({
    name: { type: String, required: true, unique: true },
    normalized: String,
    description: String,
    grants: [{ type: String, required: true }],
    hierarchy: { type: Boolean, required: true, default: true },
}, {
    toObject: { getters: true, virtuals: true },
    toJSON: { virtuals: true },
});
roleSchema.virtual('isAdmin').get(function () {
    if (lodash_1.default.isUndefined(global.roles))
        return false;
    const role = lodash_1.default.find(global.roles, (r) => r.normalized === this.normalized);
    if (!role)
        return false;
    return lodash_1.default.indexOf(role.grants, 'admin:*') !== -1;
});
roleSchema.virtual('isAgent').get(function () {
    if (lodash_1.default.isUndefined(global.roles))
        return false;
    const role = lodash_1.default.find(global.roles, { normalized: this.normalized });
    if (!role)
        return false;
    return lodash_1.default.indexOf(role.grants, 'agent:*') !== -1;
});
roleSchema.plugin(mongoose_lean_virtuals_1.default);
roleSchema.pre('save', function (next) {
    this.name = utils_1.default.sanitizeFieldPlainText(this.name.trim());
    this.normalized = utils_1.default.sanitizeFieldPlainText(this.name.toLowerCase().trim());
    return next();
});
roleSchema.method('updateGrants', function (grants, callback) {
    this.grants = grants;
    this.save(callback);
});
roleSchema.method('updateGrantsAndHierarchy', function (grants, hierarchy, callback) {
    this.grants = grants;
    this.hierarchy = hierarchy;
    this.save(callback);
});
roleSchema.static('getRoles', function getRoles(callback) {
    return this.find({}).exec(callback);
});
roleSchema.static('getRolesLean', function (callback) {
    return this.find({}).lean({ virtuals: true }).exec(callback);
});
roleSchema.static('getRole', function getRole(id, callback) {
    const q = this.findOne({ _id: id });
    return q.exec(callback);
});
roleSchema.static('getRoleByName', function getRoleByName(name, callback) {
    const q = this.findOne({ normalized: new RegExp('^' + name.trim() + '$', 'i') });
    return q.exec(callback);
});
roleSchema.static('getAgentRoles', function getAgentRoles(callback) {
    const q = this.find({});
    q.exec(function (err, roles) {
        if (err)
            return callback(err);
        const rolesWithAgent = lodash_1.default.filter(roles, function (role) {
            return lodash_1.default.indexOf(role.grants, 'agent:*') !== -1;
        });
        return callback(null, rolesWithAgent);
    });
});
exports.RoleModel = (0, mongoose_1.model)(exports.COLLECTION, roleSchema);
exports.default = exports.RoleModel;
module.exports = exports.RoleModel;
