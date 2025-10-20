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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const lodash_1 = __importDefault(require("lodash"));
const logger_1 = __importDefault(require("../logger"));
const models_1 = require("../models");
const register = function (callback) {
    return new Promise((resolve, reject) => {
        ;
        (async () => {
            try {
                const roles = await models_1.RoleModel.getRolesLean();
                const ro = await models_1.RoleOrderModel.getOrderLean();
                logger_1.default.debug('Registering Permissions...');
                global.roleOrder = ro;
                global.roles = roles;
                if (typeof callback === 'function')
                    return callback();
                return resolve();
            }
            catch (e) {
                logger_1.default.warn(e);
                if (typeof callback === 'function')
                    return callback(e);
                return reject(e);
            }
        })();
    });
};
const canThis = function (role, a, adminOverride = false) {
    if (!role)
        return false;
    let roleId = role;
    if (role._id) {
        roleId = role._id;
    }
    const roles = global.roles;
    if (lodash_1.default.isUndefined(roles))
        return false;
    const rolePerm = lodash_1.default.find(roles, (role) => role._id.toString() === roleId.toString());
    if (!rolePerm)
        return false;
    if (adminOverride && rolePerm.isAdmin)
        return true;
    if (lodash_1.default.indexOf(rolePerm.grants, '*') !== -1)
        return true;
    const actionType = a.split(':')[0];
    const action = a.split(':')[1];
    if (lodash_1.default.isUndefined(actionType) || lodash_1.default.isUndefined(action))
        return false;
    const result = lodash_1.default.filter(rolePerm.grants, (v) => lodash_1.default.startsWith(v, actionType + ':'));
    if (!result || result.length < 1)
        return false;
    if (result.length === 1) {
        if (result[0] === '*')
            return true;
    }
    const singleResult = result[0];
    let typePerm = singleResult.split(':')[1]?.split(' ');
    typePerm = lodash_1.default.uniq(typePerm);
    if (lodash_1.default.indexOf(typePerm, '*') !== -1)
        return true;
    return lodash_1.default.indexOf(typePerm, action) !== -1;
};
const getRoles = (action) => {
    if (!action)
        return false;
    let rolesWithAction = [];
    const roles = global.roles;
    if (lodash_1.default.isUndefined(roles))
        return [];
    lodash_1.default.each(roles, function (role) {
        const actionType = action.split(':')[0];
        const theAction = action.split(':')[1];
        if (lodash_1.default.isUndefined(actionType) || lodash_1.default.isUndefined(theAction))
            return;
        if (lodash_1.default.indexOf(role.grants, '*') !== -1) {
            rolesWithAction.push(role);
            return;
        }
        const result = lodash_1.default.filter(role.grants, function (value) {
            if (lodash_1.default.startsWith(value, actionType + ':'))
                return value;
            return null;
        });
        if (lodash_1.default.isUndefined(result) || lodash_1.default.size(result) < 1)
            return;
        if (lodash_1.default.size(result) === 1) {
            if (result[0] === '*') {
                rolesWithAction.push(role);
                return;
            }
        }
        const singleResult = result[0];
        let typePerm = singleResult.split(':')[1]?.split(' ');
        typePerm = lodash_1.default.uniq(typePerm);
        if (lodash_1.default.indexOf(typePerm, '*') !== -1) {
            rolesWithAction.push(role);
            return;
        }
        if (lodash_1.default.indexOf(typePerm, theAction) !== -1) {
            rolesWithAction.push(role);
        }
    });
    rolesWithAction = lodash_1.default.uniq(rolesWithAction);
    return rolesWithAction;
};
function hasHierarchyEnabled(roleId) {
    const role = lodash_1.default.find(global.roles, function (o) {
        return o._id.toString() === roleId.toString();
    });
    if (lodash_1.default.isUndefined(role) || lodash_1.default.isUndefined(role.hierarchy))
        return true;
    return role.hierarchy;
}
function parseRoleHierarchy(roleId) {
    const roleOrder = global.roleOrder?.order;
    const idx = lodash_1.default.findIndex(roleOrder, function (i) {
        return i.toString() === roleId.toString();
    });
    if (idx === -1)
        return [];
    return lodash_1.default.slice(roleOrder, idx);
}
function hasPermOverRole(ownRoleId, extRoleId) {
    const roles = parseRoleHierarchy(extRoleId);
    const i = lodash_1.default.find(roles, function (o) {
        return o.toString() === ownRoleId.toString();
    });
    return !lodash_1.default.isUndefined(i);
}
function isAdmin(roleId, callback) {
    models_1.RoleModel.get(roleId, function (err, role) {
        if (err)
            return callback(false);
        if (!role)
            return callback(false);
        return callback(role.isAdmin);
    });
}
function isAdminSync(roleId) {
    const roles = global.roles;
    if (!roles)
        return false;
    const role = lodash_1.default.find(roles, function (r) {
        return r._id.toString() === roleId.toString();
    });
    if (!role)
        return false;
    return role.isAdmin;
}
function buildGrants(obj) {
    return lodash_1.default.map(obj, function (v, k) {
        return k + ':' + lodash_1.default.join(v, ' ');
    });
}
const Permissions = {
    register,
    flushRoles: register,
    canThis,
    hasHierarchyEnabled,
    parseRoleHierarchy,
    hasPermOverRole,
    getRoles,
    isAdmin,
    isAdminSync,
    buildGrants,
};
exports.default = Permissions;
module.exports = Permissions;
