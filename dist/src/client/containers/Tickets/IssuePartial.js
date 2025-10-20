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
 *  Updated:    6/24/19 5:32 PM
 *  Copyright (c) 2014-2019 Trudesk, Inc. All rights reserved.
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
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importStar(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
const Avatar_1 = __importDefault(require("components/Avatar/Avatar"));
const react_html_parser_1 = __importDefault(require("react-html-parser"));
const socketEventConsts_1 = require("serverSocket/socketEventConsts");
const helpers_1 = __importDefault(require("lib/helpers"));
const axios_1 = __importDefault(require("axios"));
const logger_1 = __importDefault(require("../../logger"));
const setupImages = parent => {
    const imagesEl = parent.issueBody.querySelectorAll('img:not(.hasLinked)');
    imagesEl.forEach(i => helpers_1.default.setupImageLink(i));
};
const setupLinks = parent => {
    const linksEl = parent.issueBody.querySelectorAll('a');
    linksEl.forEach(i => helpers_1.default.setupLinkWarning(i));
};
let IssuePartial = class IssuePartial extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.ticketId = '';
        this.status = null;
        this.owner = null;
        this.subject = '';
        this.issue = '';
        this.attachments = [];
        (0, mobx_1.makeObservable)(this);
        this.ticketId = this.props.ticketId;
        this.status = this.props.status;
        this.owner = this.props.owner;
        this.subject = this.props.subject;
        this.issue = this.props.issue;
        this.attachments = this.props.attachments;
        this.onUpdateTicketAttachments = this.onUpdateTicketAttachments.bind(this);
    }
    componentDidMount() {
        setupImages(this);
        setupLinks(this);
        this.props.socket.on(socketEventConsts_1.TICKETS_UI_ATTACHMENTS_UPDATE, this.onUpdateTicketAttachments);
    }
    componentDidUpdate(prevProps) {
        if (prevProps.ticketId !== this.props.ticketId)
            this.ticketId = this.props.ticketId;
        if (prevProps.status !== this.props.status)
            this.status = this.props.status;
        if (prevProps.owner !== this.props.owner)
            this.owner = this.props.owner;
        if (prevProps.subject !== this.props.subject)
            this.subject = this.props.subject;
        if (prevProps.issue !== this.props.issue)
            this.issue = this.props.issue;
        if (prevProps.attachments !== this.props.attachments)
            this.attachments = this.props.attachments;
    }
    componentWillUnmount() {
        this.props.socket.off(socketEventConsts_1.TICKETS_UI_ATTACHMENTS_UPDATE, this.onUpdateTicketAttachments);
    }
    onUpdateTicketAttachments(data) {
        if (this.ticketId === data.ticket._id) {
            this.attachments = data.ticket.attachments;
        }
    }
    onAttachmentInputChange(e) {
        const formData = new FormData();
        const attachmentFile = e.target.files[0];
        formData.append('ticketId', this.ticketId);
        formData.append('attachment', attachmentFile);
        const token = document.querySelector('meta[name="csrf-token"]').getAttribute('content');
        axios_1.default
            .post(`/tickets/uploadattachment`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
                'CSRF-TOKEN': token
            }
        })
            .then(() => {
            this.props.socket.emit(socketEventConsts_1.TICKETS_UI_ATTACHMENTS_UPDATE, { _id: this.ticketId });
            helpers_1.default.UI.showSnackbar('Attachment Successfully Uploaded');
        })
            .catch(error => {
            logger_1.default.error(error);
            if (error.response)
                logger_1.default.error(error.response);
            helpers_1.default.UI.showSnackbar(error, true);
        });
    }
    removeAttachment(e, attachmentId) {
        axios_1.default
            .delete(`/api/v1/tickets/${this.ticketId}/attachments/remove/${attachmentId}`)
            .then(() => {
            this.props.socket.emit(socketEventConsts_1.TICKETS_UI_ATTACHMENTS_UPDATE, { _id: this.ticketId });
            helpers_1.default.UI.showSnackbar('Attachment Removed');
        })
            .catch(error => {
            logger_1.default.error(error);
            if (error.response)
                logger_1.default.error(error.response);
            helpers_1.default.UI.showSnackbar(error, true);
        });
    }
    render() {
        return (<div className='initial-issue uk-clearfix'>
        <Avatar_1.default image={this.owner.image} userId={this.owner._id}/>
        {/* Issue */}
        <div className='issue-text'>
          <h3 className='subject-text'>{this.subject}</h3>
          <a href={`mailto:${this.owner.email}`}>
            {this.owner.fullname} &lt;{this.owner.email}&gt;
          </a>
          <br />
          <time dateTime={helpers_1.default.formatDate(this.props.date, 'YYYY-MM-DD HH:mm')}>
            {helpers_1.default.formatDate(this.props.date, this.props.dateFormat)}
          </time>
          <br />
          {/* Attachments */}
          <ul className='attachments'>
            {this.attachments &&
                this.attachments.map(attachment => (<li key={attachment._id}>
                  <a href={attachment.path} className='no-ajaxy' rel='noopener noreferrer' target='_blank'>
                    {attachment.name}
                  </a>
                  {this.status !== 3 && (<a role='button' className={'remove-attachment'} onClick={e => this.removeAttachment(e, attachment._id)}>
                      <i className='fa fa-remove'/>
                    </a>)}
                </li>))}
          </ul>
          <div className='issue-body' ref={r => (this.issueBody = r)}>
            {(0, react_html_parser_1.default)(this.issue)}
          </div>
        </div>
        {/* Permissions on Fragment for edit */}
        {this.status !== 3 && helpers_1.default.hasPermOverRole(this.props.owner.role, null, 'tickets:update', true) && (<react_1.Fragment>
            <div className={'edit-issue'} onClick={() => {
                    if (this.props.editorWindow)
                        this.props.editorWindow.openEditorWindow({
                            subject: this.subject,
                            text: this.issue,
                            onPrimaryClick: data => {
                                this.props.socket.emit(socketEventConsts_1.TICKETS_ISSUE_SET, {
                                    _id: this.ticketId,
                                    value: data.text,
                                    subject: data.subjectText
                                });
                            }
                        });
                }}>
              <i className='material-icons'>&#xE254;</i>
            </div>
            <form className='form nomargin' encType='multipart/form-data'>
              <div className='add-attachment' onClick={e => this.attachmentInput.click()}>
                <i className='material-icons'>&#xE226;</i>
              </div>

              <input ref={r => (this.attachmentInput = r)} className='hide' type='file' onChange={e => this.onAttachmentInputChange(e)}/>
            </form>
          </react_1.Fragment>)}
      </div>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], IssuePartial.prototype, "ticketId", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], IssuePartial.prototype, "status", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], IssuePartial.prototype, "owner", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], IssuePartial.prototype, "subject", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], IssuePartial.prototype, "issue", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], IssuePartial.prototype, "attachments", void 0);
IssuePartial = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], IssuePartial);
IssuePartial.propTypes = {
    ticketId: prop_types_1.default.string.isRequired,
    status: prop_types_1.default.number.isRequired,
    owner: prop_types_1.default.object.isRequired,
    subject: prop_types_1.default.string.isRequired,
    issue: prop_types_1.default.string.isRequired,
    date: prop_types_1.default.string.isRequired,
    dateFormat: prop_types_1.default.string.isRequired,
    attachments: prop_types_1.default.array,
    editorWindow: prop_types_1.default.object,
    socket: prop_types_1.default.object.isRequired
};
exports.default = IssuePartial;
