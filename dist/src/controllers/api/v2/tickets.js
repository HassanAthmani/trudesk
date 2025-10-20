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
 *  Updated:    2/14/19 12:05 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const async_1 = __importDefault(require("async"));
const lodash_1 = __importDefault(require("lodash"));
// @ts-ignore
const marked = __importStar(require("marked"));
const path_1 = __importDefault(require("path"));
// @ts-ignore
const sanitize_html_1 = __importDefault(require("sanitize-html"));
const xss_1 = __importDefault(require("xss"));
const config_1 = __importDefault(require("../../../config"));
const emitter_1 = __importDefault(require("../../../emitter"));
const logger_1 = __importDefault(require("../../../logger"));
const models_1 = require("../../../models");
const permissions_1 = __importDefault(require("../../../permissions"));
const apiUtils_1 = __importDefault(require("../apiUtils"));
const ticketCreate = async (req, res) => {
    if (!req.user)
        return apiUtils_1.default.sendApiError(res, 403);
    const postTicket = req.body;
    if (!postTicket || !postTicket.subject || !postTicket.issue)
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    const socketId = postTicket.socketId ? postTicket.socketId : '';
    if (!postTicket.tags) {
        postTicket.tags = [];
    }
    else if (!lodash_1.default.isArray(postTicket.tags)) {
        postTicket.tags = [postTicket.tags];
    }
    try {
        const requestUser = req.user;
        const user = await models_1.UserModel.findOne({ _id: requestUser._id });
        if (!user || user.deleted)
            return apiUtils_1.default.sendApiError_InvalidPostData(res);
        const HistoryItem = {
            action: 'ticket:created',
            description: 'Ticket was created.',
            owner: requestUser._id
        };
        const ticket = (0, models_1.TicketModel)(postTicket);
        if (postTicket.owner)
            ticket.owner = postTicket.owner;
        else
            ticket.owner = requestUser._id;
        ticket.subject = (0, sanitize_html_1.default)(ticket.subject).trim();
        let tIssue = ticket.issue;
        tIssue = tIssue.replace(/(\r\n|\n\r|\r|\n)/g, '<br>');
        tIssue = (0, sanitize_html_1.default)(tIssue).trim();
        ticket.issue = (0, xss_1.default)(marked.parse(tIssue));
        ticket.history = [HistoryItem];
        ticket.subscribers = [user._id];
        let savedTicket = await ticket.save();
        savedTicket = await savedTicket.populate('group owner priority');
        emitter_1.default.emit('ticket:created', {
            hostname: req.headers.host,
            socketId: socketId,
            ticket: savedTicket
        });
        return apiUtils_1.default.sendApiSuccess(res, { ticket: savedTicket });
    }
    catch (e) {
        logger_1.default.warn(e);
        return apiUtils_1.default.sendApiError(res, 400, e);
    }
};
const ticketsGet = async (req, res) => {
    const query = req.query;
    const type = query.type || 'all';
    let limit = 50;
    let page = 0;
    try {
        limit = query.limit ? parseInt(query.limit) : limit;
        page = query.page ? parseInt(query.page) : page;
    }
    catch (e) {
        logger_1.default.warn(e);
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    }
    const queryObject = {
        limit,
        page,
    };
    try {
        let groups = [];
        const requestUser = req.user;
        if (requestUser.role.isAdmin || requestUser.role.isAgent) {
            const dbGroups = await models_1.DepartmentModel.getDepartmentGroupsOfUser(requestUser._id);
            groups = dbGroups.map((g) => g?._id);
        }
        else {
            groups = await models_1.GroupModel.getAllGroupsOfUser(requestUser._id);
        }
        const mappedGroups = groups.map((g) => g?._id);
        switch (type.toLowerCase()) {
            case 'active':
                queryObject.status = [0, 1, 2];
                break;
            case 'assigned':
                queryObject.filter = {
                    assignee: [requestUser._id],
                };
                break;
            case 'unassigned':
                queryObject.unassigned = true;
                break;
            case 'new':
                queryObject.status = [0];
                break;
            case 'open':
                queryObject.status = [1];
                break;
            case 'pending':
                queryObject.status = [2];
                break;
            case 'closed':
                queryObject.status = [3];
                break;
            case 'filter':
                try {
                    queryObject.filter = JSON.parse(query.filter);
                    queryObject.status = queryObject.filter.status;
                }
                catch (error) {
                    logger_1.default.warn(error);
                }
                break;
        }
        if (!permissions_1.default.canThis(requestUser.role, 'tickets:viewall', false))
            queryObject.owner = requestUser._id;
        const tickets = await models_1.TicketModel.getTicketsWithObject(mappedGroups, queryObject);
        const totalCount = await models_1.TicketModel.getCountWithObject(mappedGroups, queryObject);
        return apiUtils_1.default.sendApiSuccess(res, {
            tickets,
            count: tickets.length,
            totalCount,
            page,
            prevPage: page === 0 ? 0 : page - 1,
            nextPage: page * limit + limit <= totalCount ? page + 1 : page,
        });
    }
    catch (err) {
        logger_1.default.warn(err);
        return apiUtils_1.default.sendApiError(res, 500, err.message);
    }
};
const ticketsV2 = {
    create: ticketCreate,
    get: ticketsGet
};
ticketsV2.single = async function (req, res) {
    try {
        const uid = req.params.uid;
        if (!uid)
            return apiUtils_1.default.sendApiError(res, 400, 'Invalid Parameters');
        models_1.TicketModel.getTicketByUid(uid, async function (err, ticket) {
            if (err)
                return apiUtils_1.default.sendApiError(res, 500, err);
            if (!ticket)
                return apiUtils_1.default.sendApiError(res, 404, 'Ticket not found');
            if (req.user.role.isAdmin || req.user.role.isAgent) {
                const dbGroups = await models_1.DepartmentModel.getDepartmentGroupsOfUser(req.user._id);
                const groups = dbGroups.map((g) => g?._id.toString());
                if (groups.includes(ticket.group._id.toString())) {
                    return apiUtils_1.default.sendApiSuccess(res, { ticket });
                }
                else {
                    return apiUtils_1.default.sendApiError(res, 403, 'Forbidden');
                }
            }
            else {
                const userGroups = await models_1.GroupModel.getAllGroupsOfUser(req.user._id);
                const groupIds = userGroups.map(function (m) {
                    return m._id.toString();
                });
                if (groupIds.includes(ticket.group._id.toString())) {
                    return apiUtils_1.default.sendApiSuccess(res, { ticket });
                }
                else {
                    return apiUtils_1.default.sendApiError(res, 403, 'Forbidden');
                }
            }
        });
    }
    catch (e) {
        return apiUtils_1.default.sendApiError(res, 500, e.message);
    }
};
ticketsV2.update = async function (req, res) {
    const uid = req.params.uid;
    const putTicket = req.body.ticket;
    if (!uid || !putTicket)
        return apiUtils_1.default.sendApiError(res, 400, 'Invalid Parameters');
    // todo: complete this...
    try {
        let ticket = await models_1.TicketModel.getTicketByUid(uid);
        return apiUtils_1.default.sendApiSuccess(res, { ticket });
    }
    catch (e) {
        return apiUtils_1.default.sendApiError(res, 400, e);
    }
};
ticketsV2.batchUpdate = function (req, res) {
    const batch = req.body.batch;
    if (!lodash_1.default.isArray(batch))
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    async_1.default.each(batch, function (batchTicket, next) {
        models_1.TicketModel.getTicketById(batchTicket.id, function (err, ticket) {
            if (err)
                return next(err);
            if (!lodash_1.default.isUndefined(batchTicket.status)) {
                ticket.status = batchTicket.status;
                const HistoryItem = {
                    action: 'ticket:set:status',
                    description: 'status set to: ' + batchTicket.status,
                    owner: req.user._id,
                };
                ticket.history.push(HistoryItem);
            }
            return ticket.save(next);
        });
    }, function (err) {
        if (err)
            return apiUtils_1.default.sendApiError(res, 400, err.message);
        return apiUtils_1.default.sendApiSuccess(res);
    });
};
ticketsV2.delete = function (req, res) {
    const id = req.params.id;
    if (!id)
        return apiUtils_1.default.sendApiError(res, 400, 'Invalid Parameters');
    models_1.TicketModel.softDelete(id, (err, success) => {
        if (err)
            return apiUtils_1.default.sendApiError(res, 500, err.message);
        if (!success)
            return apiUtils_1.default.sendApiError(res, 500, 'Unable to delete ticket');
        return apiUtils_1.default.sendApiSuccess(res, { deleted: true });
    });
};
ticketsV2.permDelete = function (req, res) {
    const id = req.params.id;
    if (!id)
        return apiUtils_1.default.sendApiError(res, 400, 'Invalid Parameters');
    models_1.TicketModel.deleteOne({ _id: id }, function (err, success) {
        if (err)
            return apiUtils_1.default.sendApiError(res, 400, err.message);
        if (!success)
            return apiUtils_1.default.sendApiError(res, 400, 'Unable to delete ticket');
        return apiUtils_1.default.sendApiSuccess(res, { deleted: true });
    });
};
ticketsV2.postComment = async (req, res) => {
    const commentJson = req.body;
    if (!commentJson)
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    let comment = commentJson.comment;
    const owner = commentJson.ownerId || req.user._id;
    const ticketId = commentJson._id;
    if (!ticketId || !comment || !owner)
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    try {
        let ticket = await models_1.TicketModel.getTicketById(ticketId);
        if (!ticket)
            return apiUtils_1.default.sendApiError_InvalidPostData(res);
        const marked = require('marked');
        marked.setOptions({
            breaks: true
        });
        comment = (0, sanitize_html_1.default)(comment).trim();
        const Comment = {
            owner,
            date: new Date(),
            comment: (0, xss_1.default)(marked.parse(comment))
        };
        ticket.updated = Date.now();
        ticket.comments.push(Comment);
        const HistoryItem = {
            action: 'ticket:comment:added',
            description: 'Comment was added',
            owner
        };
        ticket.history.push(HistoryItem);
        ticket = await ticket.save();
        if (!permissions_1.default.canThis(req.user.role, 'tickets:notes'))
            ticket.notes = [];
        emitter_1.default.emit('ticket:comment:added', ticket, Comment, req.headers.host);
        return apiUtils_1.default.sendApiSuccess(res, { ticket });
    }
    catch (e) {
        return apiUtils_1.default.sendApiError(res, 500, e.message);
    }
};
ticketsV2.postNote = async (req, res) => {
    const payload = req.body;
    if (!payload.ticketid || !payload.note)
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    try {
        let ticket = await models_1.TicketModel.getTicketById(payload.ticketid);
        if (!ticket)
            return apiUtils_1.default.sendApiError_InvalidPostData(res);
        const Note = {
            owner: payload.owner || req.user._id,
            date: new Date(),
            note: (0, xss_1.default)(marked.parse(payload.note)),
        };
        ticket.updated = Date.now();
        ticket.notes.push(Note);
        const HistoryItem = {
            action: 'ticket:note:added',
            description: 'Internal note was added',
            owner: payload.owner || req.user._id,
        };
        ticket.history.push(HistoryItem);
        ticket = await ticket.save();
        ticket = await models_1.TicketModel.populate(ticket, 'subscribers notes.owner history.owner');
        emitter_1.default.emit('ticket:note:added', ticket, Note);
        return apiUtils_1.default.sendApiSuccess(res, { ticket });
    }
    catch (e) {
        console.log(e);
        return apiUtils_1.default.sendApiError(res, 500, e.message);
    }
};
ticketsV2.uploadInline = function (req, res) {
    const Chance = require('Chance');
    const chance = new Chance();
    const fs = require('fs-extra');
    const Busboy = require('busboy');
    const busboy = Busboy({
        headers: req.headers,
        limits: {
            files: 1,
            fileSize: 5 * 1024 * 1024 // 5mb
        }
    });
    const object = {};
    let error;
    object.ticketId = req.headers.ticketid;
    if (!object.ticketId)
        return res.status(400).json({ success: false });
    busboy.on('file', function (name, file, info) {
        const filename = info.filename;
        const mimetype = info.mimeType;
        if (mimetype.indexOf('image/') === -1) {
            error = {
                status: 500,
                message: 'Invalid File Type',
            };
            return file.resume();
        }
        const ext = path_1.default.extname(filename);
        const allowedExtensions = [
            '.jpg',
            '.jpeg',
            '.jpe',
            '.jif',
            '.jfif',
            '.jfi',
            '.png',
            '.gif',
            '.webp',
            '.tiff',
            '.tif',
            '.bmp',
            '.dib',
            '.heif',
            '.heic',
        ];
        if (!allowedExtensions.includes(ext.toLocaleLowerCase())) {
            error = {
                status: 400,
                message: 'Invalid File Type',
            };
            return file.resume();
        }
        object.ticketId = object.ticketId.replace('..', '');
        const savePath = path_1.default.resolve(config_1.default.trudeskRoot(), 'public/uploads/tickets', object.ticketId);
        // const sanitizedFilename = filename.replace(/[^a-z0-9.]/gi, '_').toLowerCase();
        const sanitizedFilename = chance.hash({ length: 20 }) + ext;
        if (!fs.existsSync(savePath))
            fs.ensureDirSync(savePath);
        object.filePath = path_1.default.join(savePath, 'inline_' + sanitizedFilename);
        object.filename = sanitizedFilename;
        object.mimetype = mimetype;
        if (fs.existsSync(object.filePath)) {
            error = {
                status: 500,
                message: 'File already exists',
            };
            return file.resume();
        }
        file.on('limit', function () {
            error = {
                status: 500,
                message: 'File too large',
            };
            // Delete the temp file
            if (fs.existsSync(object.filePath))
                fs.unlinkSync(object.filePath);
            return file.resume();
        });
        file.pipe(fs.createWriteStream(object.filePath));
    });
    busboy.on('finish', function () {
        if (error)
            return res.status(error.status).send(error.message);
        if (lodash_1.default.isUndefined(object.ticketId) || lodash_1.default.isUndefined(object.filename) || lodash_1.default.isUndefined(object.filePath)) {
            return res.status(400).send('Invalid Form Data');
        }
        // Everything Checks out lets make sure the file exists and then add it to the attachments array
        if (!fs.existsSync(object.filePath))
            return res.status(500).send('File Failed to Save to Disk');
        const fileUrl = '/uploads/tickets/' + object.ticketId + '/inline_' + object.filename;
        return res.json({ filename: fileUrl, ticketId: object.ticketId });
    });
    req.pipe(busboy);
};
ticketsV2.transferToThirdParty = async (req, res) => {
    const uid = req.params.uid;
    if (!uid)
        return apiUtils_1.default.sendApiError(res, 400, 'Invalid Parameters');
    try {
        const ticket = await models_1.TicketModel.findOne({ uid });
        if (!ticket)
            return apiUtils_1.default.sendApiError(res, 400, 'Ticket not found');
        ticket.status = 3;
        await ticket.save();
        const request = require('axios');
        const nconf = require('nconf');
        const thirdParty = nconf.get('thirdParty');
        const url = thirdParty.url + '/api/v2/tickets';
        const ticketObj = {
            subject: ticket.subject,
            description: ticket.issue,
            email: ticket.owner.email,
            status: 2,
            priority: 2,
        };
        await request.post(url, ticketObj, { auth: { username: thirdParty.apikey, password: '1' } });
        return apiUtils_1.default.sendApiSuccess(res);
    }
    catch (error) {
        return apiUtils_1.default.sendApiError(res, 500, error.message);
    }
};
ticketsV2.getDeleted = async (req, res) => {
    try {
        const deletedTickets = await models_1.TicketModel.find({ deleted: true });
        return apiUtils_1.default.sendApiSuccess(res, { deletedTickets, count: deletedTickets.length });
    }
    catch (e) {
        return apiUtils_1.default.sendApiError(res, 500, e.message);
    }
};
ticketsV2.stats = async (req, res) => {
    const ticketStats = require('../../../lib/ticketStats');
    const timespan = req.params.timespan;
    const acceptValues = ['30', '60', '90', '180', '365'];
    if (acceptValues.indexOf(timespan) === -1)
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    try {
        const tickets = await models_1.TicketModel.getTicketsPastDays(parseInt(timespan));
        let mostActiveTicket = null;
        for (const t of tickets) {
            if (!mostActiveTicket) {
                mostActiveTicket = t;
            }
            else if (mostActiveTicket.history.length < t.history.length)
                mostActiveTicket = t;
        }
        const result = {
            tickets,
            closedCount: tickets.filter((ticket) => ticket.status === 3).length,
            count: tickets.length,
            avgResponse: ticketStats.buildAvgResponse(tickets),
            graphData: ticketStats.buildGraphData(tickets, timespan),
            mostActiveTicket,
            mostCommenter: ticketStats.buildMostComments(tickets),
            mostRequester: ticketStats.buildMostRequester(tickets),
            mostAssignee: ticketStats.buildMostAssignee(tickets),
        };
        return apiUtils_1.default.sendApiSuccess(res, result);
    }
    catch (e) {
        return apiUtils_1.default.sendApiError(res, 500, e.message);
    }
};
ticketsV2.topGroups = async (req, res) => {
    try {
        const top = req.params.top;
        const timespan = req.params.timespan;
        if (!top || !timespan)
            return apiUtils_1.default.sendApiError_InvalidPostData(res);
        const groups = await models_1.TicketModel.getTopTicketGroups(timespan, top);
        return apiUtils_1.default.sendApiSuccess(res, { groups });
    }
    catch (e) {
        return apiUtils_1.default.sendApiError(res, 500, e.message);
    }
};
ticketsV2.topTags = async (req, res) => {
    try {
        let timespan = req.params.timespan;
        if (!timespan)
            timespan = 30;
        const tickets = await models_1.TicketModel.getTicketsPastDays(parseInt(timespan));
        const tagStats = require('../../../cache/tagStats');
        const tags = await tagStats(tickets, timespan);
        return apiUtils_1.default.sendApiSuccess(res, { tags });
    }
    catch (e) {
        return apiUtils_1.default.sendApiError(res, 500, e.message);
    }
};
ticketsV2.types = {};
ticketsV2.types.create = async (req, res) => {
    const data = req.body;
    if (!data || !data.name)
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    try {
        const type = await models_1.TicketTypeModel.create({
            name: data.name
        });
        return apiUtils_1.default.sendApiSuccess(res, { type });
    }
    catch (e) {
        return apiUtils_1.default.sendApiError(res, 400, e);
    }
};
ticketsV2.types.update = async (req, res) => {
    const id = req.params.id;
    const data = req.body;
    if (!id || !data)
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    try {
        let type = await models_1.TicketTypeModel.getType(id);
        if (!type)
            return apiUtils_1.default.sendApiError(res, 404, 'Not Found');
        type.name = data.name;
        type = await type.save();
        return apiUtils_1.default.sendApiSuccess(res, { type });
    }
    catch (e) {
        return apiUtils_1.default.sendApiError(res, 400, e);
    }
};
ticketsV2.types.delete = async (req, res) => {
    const newTypeId = req.body.newTypeId;
    const delTypeId = req.params.id;
    if (!delTypeId || !newTypeId)
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    try {
        const mailerTicketType = await models_1.SettingModel.getSettingsByName('mailer:check:ticketype');
        if (mailerTicketType && mailerTicketType.value.toString().toLowerCase() === delTypeId.toString().toLowerCase()) {
            const error = {
                custom: true,
                message: 'Type currently "Default Ticket Type" for mailer check.'
            };
            return apiUtils_1.default.sendApiError(res, 400, error);
        }
        await models_1.TicketModel.updateType(delTypeId, newTypeId);
        await models_1.TicketTypeModel.deleteOne({ _id: delTypeId });
        return apiUtils_1.default.sendApiSuccess(res);
    }
    catch (e) {
        console.log(e);
        return apiUtils_1.default.sendApiError(res, 400, e);
    }
};
ticketsV2.types.addPriority = async (req, res) => {
    const id = req.params.id;
    const data = req.body;
    if (!id || !data || !data.priority)
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    try {
        let type = await models_1.TicketTypeModel.getType(id);
        if (!type)
            return apiUtils_1.default.sendApiError(res, 404, 'Not Found');
        await type.addPriority(data.priority);
        type = await type.save();
        type = await type.populate('priorities');
        return apiUtils_1.default.sendApiSuccess(res, { type });
    }
    catch (e) {
        return apiUtils_1.default.sendApiError(res, 400, e);
    }
};
ticketsV2.types.removePriority = async (req, res) => {
    const id = req.params.id;
    const data = req.body;
    if (!id || !data || !data.priority)
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    try {
        let type = await models_1.TicketTypeModel.getType(id);
        if (!type)
            return apiUtils_1.default.sendApiError(res, 404, 'Not Found');
        await type.removePriority(data.priority);
        type = await type.save();
        type = await type.populate('priorities');
        return apiUtils_1.default.sendApiSuccess(res, { type });
    }
    catch (e) {
        return apiUtils_1.default.sendApiError(res, 400, e);
    }
};
ticketsV2.priority = {};
ticketsV2.priority.create = async (req, res) => {
    const data = req.body;
    const name = data.name;
    const overdueIn = data.overdueIn;
    const htmlColor = data.htmlColor;
    if (!name || !overdueIn || !htmlColor)
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    try {
        const priority = await models_1.PriorityModel.create({
            name,
            overdueIn,
            htmlColor
        });
        return apiUtils_1.default.sendApiSuccess(res, { priority });
    }
    catch (e) {
        return apiUtils_1.default.sendApiError(res, 400, e);
    }
};
ticketsV2.priority.update = async (req, res) => {
    const id = req.params.id;
    const data = req.body;
    if (!id || !data)
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    try {
        let priority = await models_1.PriorityModel.getPriority(id);
        if (!priority)
            return apiUtils_1.default.sendApiError(res, 404, 'Not Found');
        if (data.name)
            priority.name = data.name;
        if (data.htmlColor)
            priority.htmlColor = data.htmlColor;
        if (data.overdueIn)
            priority.overdueIn = data.overdueIn;
        priority = await priority.save();
        return apiUtils_1.default.sendApiSuccess(res, { priority });
    }
    catch (e) {
        return apiUtils_1.default.sendApiError(res, 400, e);
    }
};
ticketsV2.priority.delete = async (req, res) => {
    const id = req.params.id;
    const data = req.body;
    if (!id || !data || !data.newPriority)
        return apiUtils_1.default.sendApiError_InvalidPostData(res);
    try {
        await models_1.TicketModel.updateMany({ priority: id }, { priority: data.newPriority });
        const priority = await models_1.PriorityModel.findOne({ _id: id });
        if (!priority)
            return apiUtils_1.default.sendApiError_InvalidPostData(res);
        if (priority.default)
            return apiUtils_1.default.sendApiError(res, 400, { message: 'Unable to delete default priority: ' + priority.name });
        const success = await models_1.PriorityModel.deleteOne({ _id: id });
        if (!success)
            return apiUtils_1.default.sendApiError(res, 400, { message: `Unable to delete: ${id}` });
        return apiUtils_1.default.sendApiSuccess(res);
    }
    catch (e) {
        return apiUtils_1.default.sendApiError(res, 400, e);
    }
};
ticketsV2.info = {};
ticketsV2.info.types = async (req, res) => {
    try {
        const ticketTypes = await models_1.TicketTypeModel.find({});
        const priorities = await models_1.PriorityModel.find({});
        return apiUtils_1.default.sendApiSuccess(res, { ticketTypes, priorities });
    }
    catch (err) {
        logger_1.default.warn(err);
        return apiUtils_1.default.sendApiError(res, 500, err.message);
    }
};
ticketsV2.info.tags = async (req, res) => {
    try {
        const tags = await models_1.TicketTagModel.find({}).sort('normalized');
        return apiUtils_1.default.sendApiSuccess(res, { tags });
    }
    catch (err) {
        logger_1.default.warn(err);
        return apiUtils_1.default.sendApiError(res, 500, err.message);
    }
};
module.exports = ticketsV2;
