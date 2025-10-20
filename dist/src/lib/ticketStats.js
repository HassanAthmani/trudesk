"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildMostAssignee = exports.buildMostComments = exports.buildMostRequester = exports.buildAvgResponse = exports.buildGraphData = void 0;
const lodash_1 = __importDefault(require("lodash"));
const moment_1 = __importDefault(require("moment"));
const buildGraphData = (arr, days) => {
    const graphData = [];
    if (arr.length < 1) {
        return graphData;
    }
    const today = (0, moment_1.default)()
        .hour(23)
        .minute(59)
        .second(59);
    const timespanArray = [];
    for (var i = days; i--;) {
        timespanArray.push(i);
    }
    arr = lodash_1.default.map(arr, function (i) {
        return (0, moment_1.default)(i.date).format('YYYY-MM-DD');
    });
    let counted = lodash_1.default.countBy(arr);
    for (let k = 0; k < timespanArray.length; k++) {
        const obj = {};
        const day = timespanArray[k];
        const d = today.clone().subtract(day, 'd');
        obj.date = d.format('YYYY-MM-DD');
        obj.value = counted[obj.date] === undefined ? 0 : counted[obj.date];
        graphData.push(obj);
    }
    counted = null;
    return graphData;
};
exports.buildGraphData = buildGraphData;
const buildAvgResponse = ticketArray => {
    const $ticketAvg = [];
    for (let i = 0; i < ticketArray.length; i++) {
        const ticket = ticketArray[i];
        if (ticket.comments === undefined || ticket.comments.length < 1)
            continue;
        const ticketDate = (0, moment_1.default)(ticket.date);
        const firstCommentDate = (0, moment_1.default)(ticket.comments[0].date);
        const diff = firstCommentDate.diff(ticketDate, 'seconds');
        $ticketAvg.push(diff);
    }
    const ticketAvgTotal = lodash_1.default.reduce($ticketAvg, function (m, x) {
        return m + x;
    }, 0);
    const tvt = moment_1.default.duration(Math.round(ticketAvgTotal / lodash_1.default.size($ticketAvg)), 'seconds').asHours();
    return Math.floor(tvt);
};
exports.buildAvgResponse = buildAvgResponse;
const buildMostRequester = ticketArray => {
    let requesters = ticketArray.map(ticket => (ticket.owner ? ticket.owner.fullname : null));
    requesters = lodash_1.default.compact(requesters);
    let r = lodash_1.default.countBy(requesters, function (k) {
        return k;
    });
    r = (0, lodash_1.default)(r).value();
    r = lodash_1.default.map(r, function (v, k) {
        return { name: k, value: v };
    });
    r = lodash_1.default.sortBy(r, function (o) {
        return -o.value;
    });
    return lodash_1.default.first(r);
};
exports.buildMostRequester = buildMostRequester;
function flatten(arr) {
    return arr.reduce(function (flat, toFlatten) {
        return flat.concat(Array.isArray(toFlatten) ? flatten(toFlatten) : toFlatten);
    }, []);
}
const buildMostComments = ticketArray => {
    let commenters = ticketArray.map(ticket => {
        return ticket.comments.map(comment => (comment.owner ? comment.owner.fullname : null));
    });
    commenters = flatten(commenters);
    let c = lodash_1.default.countBy(commenters, function (k) {
        return k;
    });
    c = (0, lodash_1.default)(c).value();
    c = lodash_1.default.map(c, function (v, k) {
        return { name: k, value: v };
    });
    c = lodash_1.default.sortBy(c, function (o) {
        return -o.value;
    });
    return lodash_1.default.first(c);
};
exports.buildMostComments = buildMostComments;
const buildMostAssignee = ticketArray => {
    ticketArray = lodash_1.default.reject(ticketArray, function (v) {
        return lodash_1.default.isUndefined(v.assignee) || lodash_1.default.isNull(v.assignee);
    });
    const assignees = lodash_1.default.map(ticketArray, function (m) {
        return m.assignee.fullname;
    });
    let a = lodash_1.default.countBy(assignees, function (k) {
        return k;
    });
    a = (0, lodash_1.default)(a).value();
    a = lodash_1.default.map(a, function (v, k) {
        return { name: k, value: v };
    });
    a = lodash_1.default.sortBy(a, function (o) {
        return -o.value;
    });
    return lodash_1.default.first(a);
};
exports.buildMostAssignee = buildMostAssignee;
