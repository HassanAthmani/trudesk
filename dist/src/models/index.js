"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemplateModel = exports.NotificationModel = exports.NoticeModel = exports.ConversationModel = exports.MessageModel = exports.DepartmentModel = exports.UserModel = exports.TeamModel = exports.GroupModel = exports.SettingModel = exports.SessionModel = exports.RoleOrderModel = exports.RoleModel = exports.TicketTagModel = exports.PriorityModel = exports.TicketTypeModel = exports.TicketModel = void 0;
const typegoose_1 = require("@typegoose/typegoose");
const ticket_1 = __importDefault(require("./ticket"));
const tickettype_1 = require("./tickettype");
const ticketpriority_1 = require("./ticketpriority");
const tag_1 = require("./tag");
const role_1 = __importDefault(require("./role"));
const roleorder_1 = __importDefault(require("./roleorder"));
const session_1 = __importDefault(require("./session"));
const setting_1 = __importDefault(require("./setting"));
const group_1 = require("./group");
const team_1 = require("./team");
const user_1 = require("./user");
const department_1 = require("./department");
const message_1 = __importDefault(require("./chat/message"));
const conversation_1 = require("./chat/conversation");
const notice_1 = __importDefault(require("./notice"));
const notification_1 = require("./notification");
const template_1 = __importDefault(require("./template"));
exports.TicketModel = ticket_1.default;
exports.TicketTypeModel = (0, typegoose_1.getModelForClass)(tickettype_1.TicketTypeClass);
exports.PriorityModel = (0, typegoose_1.getModelForClass)(ticketpriority_1.TicketPriorityClass);
exports.TicketTagModel = (0, typegoose_1.getModelForClass)(tag_1.TicketTagClass);
exports.RoleModel = role_1.default;
exports.RoleOrderModel = roleorder_1.default;
exports.SessionModel = session_1.default;
exports.SettingModel = setting_1.default;
exports.GroupModel = (0, typegoose_1.getModelForClass)(group_1.GroupModelClass);
exports.TeamModel = (0, typegoose_1.getModelForClass)(team_1.TeamModelClass);
exports.UserModel = (0, typegoose_1.getModelForClass)(user_1.UserModelClass);
exports.DepartmentModel = (0, typegoose_1.getModelForClass)(department_1.DepartmentModelClass);
exports.MessageModel = message_1.default;
exports.ConversationModel = (0, typegoose_1.getModelForClass)(conversation_1.ConversationModelClass);
exports.NoticeModel = notice_1.default;
exports.NotificationModel = (0, typegoose_1.getModelForClass)(notification_1.NotificationModelClass);
exports.TemplateModel = template_1.default;
exports.default = {
    UserModel: exports.UserModel,
    TicketModel: ticket_1.default,
    TicketTypeModel: exports.TicketTypeModel,
    PriorityModel: exports.PriorityModel,
    TicketTagModel: exports.TicketTagModel,
    RoleModel: role_1.default,
    RoleOrderModel: roleorder_1.default,
    SessionModel: session_1.default,
    SettingModel: setting_1.default,
    GroupModel: exports.GroupModel,
    TeamModel: exports.TeamModel,
    DepartmentModel: exports.DepartmentModel,
    MessageModel: message_1.default,
    ConversationModel: exports.ConversationModel,
    NoticeModel: notice_1.default,
    NotificationModel: exports.NotificationModel,
    TemplateModel: template_1.default
};
