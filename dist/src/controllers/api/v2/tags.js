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
 *  Updated:    2/14/19 12:06 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const lodash_1 = require("lodash");
const logger_1 = __importDefault(require("../../../logger"));
const apiUtils_1 = __importDefault(require("../apiUtils"));
const models_1 = require("../../../models");
const apiTags = {};
apiTags.create = async (req, res) => {
    const data = req.body;
    if (!data.tag)
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    try {
        let tag = new models_1.TicketTagModel({
            name: data.tag
        });
        tag = await tag.save();
        return apiUtils_1.default.sendApiSuccess(res, { tag });
    }
    catch (e) {
        return apiUtils_1.default.sendApiError(res, 500, e.message);
    }
};
apiTags.getTagsWithLimit = async (req, res) => {
    const qs = req.query;
    const limit = qs.limit || 25;
    const page = qs.page || 0;
    try {
        const getTagsWithLimit = await models_1.TicketTagModel.getTagsWithLimit(parseInt(limit), parseInt(page));
        const countDocuments = await models_1.TicketTagModel.countDocuments({});
        return apiUtils_1.default.sendApiSuccess(res, {
            tags: getTagsWithLimit,
            count: countDocuments
        });
    }
    catch (e) {
        logger_1.default.error(e);
        return apiUtils_1.default.sendApiError(res, 500, e.message);
    }
};
apiTags.updateTag = async (req, res) => {
    const id = req.params.id;
    const data = req.body;
    if (!id || !data || !data.name)
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    try {
        let tag = await models_1.TicketTagModel.findOne({ _id: id });
        if (!tag)
            return apiUtils_1.default.sendApiError(res, 404, 'Tag not found');
        tag.name = data.name;
        tag = await tag.save();
        return apiUtils_1.default.sendApiSuccess(res, { tag });
    }
    catch (e) {
        logger_1.default.error(e);
        return apiUtils_1.default.sendApiError(res, 500, e.message);
    }
};
apiTags.deleteTag = async (req, res) => {
    const id = req.params.id;
    if (!id)
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    try {
        const tickets = await models_1.TicketModel.getAllTicketsByTag(id);
        for (const ticket of tickets) {
            ticket.tags = (0, lodash_1.reject)(ticket.tags, o => o._id.toString() === id.toString());
            await ticket.save();
        }
        await models_1.TicketTagModel.findByIdAndRemove(id);
        return apiUtils_1.default.sendApiSuccess(res);
    }
    catch (e) {
        return apiUtils_1.default.sendApiError(res, 500, e.message);
    }
};
module.exports = apiTags;
