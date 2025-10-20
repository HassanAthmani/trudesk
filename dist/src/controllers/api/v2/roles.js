"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const lodash_1 = __importDefault(require("lodash"));
const permissions_1 = __importDefault(require("../../../permissions"));
const emitter_1 = __importDefault(require("../../../emitter"));
const apiUtils_1 = __importDefault(require("../apiUtils"));
const models_1 = require("../../../models");
const apiRoles = {};
apiRoles.create = async (req, res) => {
    let name = req.body.name;
    if (!name)
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    name = name.trim();
    try {
        const role = await models_1.RoleModel.create({ name });
        if (!role)
            throw new Error('Invalid Role');
        let roleOrder = await models_1.RoleOrderModel.findOne({});
        if (!roleOrder)
            throw new Error('Invalid Role Order');
        roleOrder.order.push(role._id);
        roleOrder = await roleOrder.save();
        return apiUtils_1.default.sendApiSuccess(res, { role, roleOrder });
    }
    catch (e) {
        return apiUtils_1.default.sendApiError(res, 500, e.message);
    }
};
apiRoles.update = async (req, res) => {
    const _id = req.params.id;
    const data = req.body;
    if (!_id || !data)
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    const hierarchy = data.hierarchy ? data.hierarchy : false;
    const cleaned = lodash_1.default.omit(data, ['_id', 'hierarchy']);
    const grants = permissions_1.default.buildGrants(cleaned);
    try {
        const role = await models_1.RoleModel.findOne({ _id: data._id });
        if (!role)
            throw new Error('Invalid Role');
        await role.updateGrantsAndHierarchy(grants, hierarchy);
        emitter_1.default.emit('$trudesk:roles:flush');
        return apiUtils_1.default.sendApiSuccess(res);
    }
    catch (e) {
        return apiUtils_1.default.sendApiError(res, 500, e.message);
    }
};
apiRoles.updateOrder = async (req, res) => {
    if (!req.body.roleOrder)
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    try {
        let order = await models_1.RoleOrderModel.getOrder();
        if (!order) {
            order = new models_1.RoleOrderModel({
                order: req.body.roleOrder
            });
            order = await order.save();
            emitter_1.default.emit('$trudesk:roles:flush');
            return apiUtils_1.default.sendApiSuccess(res, { roleOrder: order });
        }
        else {
            order = await order.updateOrder(req.body.roleOrder);
            emitter_1.default.emit('$trudesk:roles:flush');
            return apiUtils_1.default.sendApiSuccess(res, { roleOrder: order });
        }
    }
    catch (e) {
        return apiUtils_1.default.sendApiError(res, 500, e.message);
    }
};
apiRoles.delete = async (req, res) => { };
exports.default = apiRoles;
module.exports = apiRoles;
