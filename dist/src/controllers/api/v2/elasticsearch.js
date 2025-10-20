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
 *  Updated:    4/14/19 2:32 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const lodash_1 = __importDefault(require("lodash"));
const logger_1 = __importDefault(require("../../../logger"));
const elasticsearch_1 = __importDefault(require("../../../elasticsearch"));
const ticket_1 = __importDefault(require("../../../models/ticket"));
const models_1 = require("../../../models");
const apiUtils_1 = __importDefault(require("../apiUtils"));
const apiElasticSearch = {};
apiElasticSearch.rebuild = (req, res) => {
    elasticsearch_1.default.rebuildIndex();
    return apiUtils_1.default.sendApiSuccess(res);
};
apiElasticSearch.status = async (req, res) => {
    const response = {};
    try {
        const getIndexCountData = () => new Promise((resolve, reject) => {
            ;
            (async () => {
                try {
                    const data = await elasticsearch_1.default.getIndexCount();
                    const indexCount = !lodash_1.default.isUndefined(data.count) ? data.count : 0;
                    resolve(indexCount);
                }
                catch (e) {
                    reject(e);
                }
            })();
        });
        const getDBCount = () => new Promise((resolve, reject) => {
            ;
            (async () => {
                try {
                    const ticketCount = await ticket_1.default.getCount();
                    resolve(ticketCount);
                }
                catch (e) {
                    reject(e);
                }
            })();
        });
        const [__, indexCount, ticketCount] = await Promise.all([elasticsearch_1.default.checkConnection(), getIndexCountData(), getDBCount()]);
        response.indexCount = indexCount;
        response.dbCount = ticketCount;
        response.esStatus = global.esStatus;
        response.isRebuilding = global.esRebuilding === true;
        response.inSync = response.dbCount === response.indexCount;
        return apiUtils_1.default.sendApiSuccess(res, { status: response });
    }
    catch (e) {
        if (process.env.NODE_ENV === 'development')
            logger_1.default.warn(e.message);
        return apiUtils_1.default.sendApiError(res, 500, e.message);
    }
};
apiElasticSearch.search = async (req, res) => {
    var limit = !lodash_1.default.isUndefined(req.query['limit']) ? req.query.limit : 100;
    try {
        limit = parseInt(limit);
    }
    catch (e) {
        limit = 100;
    }
    try {
        let groups = [];
        if (!req.user.role.isAdmin && !req.user.role.isAgent) {
            groups = await models_1.GroupModel.getAllGroupsOfUser(req.user._id);
        }
        else {
            groups = await models_1.DepartmentModel.getDepartmentGroupsOfUser(req.user._id);
        }
        const g = lodash_1.default.map(groups, i => i._id);
        const obj = {
            index: elasticsearch_1.default.indexName,
            body: {
                size: limit,
                from: 0,
                query: {
                    bool: {
                        must: {
                            multi_match: {
                                query: req.query['q'],
                                type: 'cross_fields',
                                operator: 'and',
                                fields: [
                                    'uid^5',
                                    'subject^4',
                                    'issue^4',
                                    'owner.fullname',
                                    'owner.username',
                                    'owner.email',
                                    'comments.owner.email',
                                    'tags.normalized',
                                    'priority.name',
                                    'type.name',
                                    'group.name',
                                    'comments.comment^3',
                                    'notes.note^3',
                                    'dateFormatted'
                                ],
                                tie_breaker: 0.3
                            }
                        },
                        filter: {
                            terms: { 'group._id': g }
                        }
                    }
                }
            }
        };
        if (!elasticsearch_1.default || !elasticsearch_1.default.esclient)
            return apiUtils_1.default.sendApiError(res, 400, 'Elasticsearch is not configured');
        elasticsearch_1.default.esclient.search(obj).then(r => {
            return res.send(r);
        });
    }
    catch (e) {
        logger_1.default.debug(e);
        return apiUtils_1.default.sendApiError(res, 500, { error: e });
    }
};
module.exports = apiElasticSearch;
