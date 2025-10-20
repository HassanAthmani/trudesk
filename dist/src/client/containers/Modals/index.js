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
 *  Updated:    2/3/19 8:28 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
// Modals
const NoticeAlertModal_1 = __importDefault(require("./NoticeAlertModal"));
const CreateTicketTypeModal_1 = __importDefault(require("./CreateTicketTypeModal"));
const DeleteTicketTypeModal_1 = __importDefault(require("./DeleteTicketTypeModal"));
const FilterTicketsModal_1 = __importDefault(require("./FilterTicketsModal"));
const AddPriorityToTypeModal_1 = __importDefault(require("./AddPriorityToTypeModal"));
const CreatePriorityModal_1 = __importDefault(require("./CreatePriorityModal"));
const DeletePriorityModal_1 = __importDefault(require("./DeletePriorityModal"));
const CreateTagModal_1 = __importDefault(require("./CreateTagModal"));
const AddTagsModal_1 = __importDefault(require("./AddTagsModal"));
const CreateTicketModal_1 = __importDefault(require("./CreateTicketModal"));
const CreateRoleModal_1 = __importDefault(require("./CreateRoleModal"));
const DeleteRoleModal_1 = __importDefault(require("./DeleteRoleModal"));
const ViewAllNotificationsModal_1 = __importDefault(require("./ViewAllNotificationsModal"));
const CreateAccountModal_1 = __importDefault(require("./CreateAccountModal"));
const EditAccountModal_1 = __importDefault(require("./EditAccountModal"));
const CreateGroupModal_1 = __importDefault(require("./CreateGroupModal"));
const EditGroupModal_1 = __importDefault(require("./EditGroupModal"));
const CreateTeamModal_1 = __importDefault(require("./CreateTeamModal"));
const EditTeamModal_1 = __importDefault(require("./EditTeamModal"));
const CreateDepartmentModal_1 = __importDefault(require("./CreateDepartmentModal"));
const EditDepartmentModal_1 = __importDefault(require("./EditDepartmentModal"));
const CreateNoticeModal_1 = __importDefault(require("containers/Modals/CreateNoticeModal"));
const EditNoticeModal_1 = __importDefault(require("containers/Modals/EditNoticeModal"));
const LinkWarningModal_1 = __importDefault(require("containers/Modals/LinkWarningModal"));
const PasswordPromptModal_1 = __importDefault(require("containers/Modals/PasswordPromptModal"));
const PrivacyPolicyModal_1 = __importDefault(require("containers/Modals/PrivacyPolicyModal"));
const ViewChangelogModal_1 = __importDefault(require("containers/Modals/ViewChangelogModal"));
const MODAL_COMPONENTS = {
    NOTICE_ALERT: NoticeAlertModal_1.default,
    CREATE_TICKET: CreateTicketModal_1.default,
    CREATE_TICKET_TYPE: CreateTicketTypeModal_1.default,
    DELETE_TICKET_TYPE: DeleteTicketTypeModal_1.default,
    FILTER_TICKET: FilterTicketsModal_1.default,
    ADD_PRIORITY_TO_TYPE: AddPriorityToTypeModal_1.default,
    CREATE_PRIORITY: CreatePriorityModal_1.default,
    DELETE_PRIORITY: DeletePriorityModal_1.default,
    CREATE_TAG: CreateTagModal_1.default,
    ADD_TAGS_MODAL: AddTagsModal_1.default,
    CREATE_ROLE: CreateRoleModal_1.default,
    DELETE_ROLE: DeleteRoleModal_1.default,
    VIEW_ALL_NOTIFICATIONS: ViewAllNotificationsModal_1.default,
    CREATE_ACCOUNT: CreateAccountModal_1.default,
    EDIT_ACCOUNT: EditAccountModal_1.default,
    CREATE_GROUP: CreateGroupModal_1.default,
    EDIT_GROUP: EditGroupModal_1.default,
    CREATE_TEAM: CreateTeamModal_1.default,
    EDIT_TEAM: EditTeamModal_1.default,
    CREATE_DEPARTMENT: CreateDepartmentModal_1.default,
    EDIT_DEPARTMENT: EditDepartmentModal_1.default,
    CREATE_NOTICE: CreateNoticeModal_1.default,
    EDIT_NOTICE: EditNoticeModal_1.default,
    LINK_WARNING: LinkWarningModal_1.default,
    PASSWORD_PROMPT: PasswordPromptModal_1.default,
    PRIVACY_POLICY: PrivacyPolicyModal_1.default,
    VIEW_CHANGELOG: ViewChangelogModal_1.default
};
const ModalRoot = ({ modalType, modalProps }) => {
    if (!modalType) {
        return <div id={'modal-wrap'}/>;
    }
    const SpecificModal = MODAL_COMPONENTS[modalType];
    return <SpecificModal {...modalProps}/>;
};
ModalRoot.propTypes = {
    modalType: prop_types_1.default.string,
    modalProps: prop_types_1.default.object
};
exports.default = (0, react_redux_1.connect)(state => state.modal)(ModalRoot);
