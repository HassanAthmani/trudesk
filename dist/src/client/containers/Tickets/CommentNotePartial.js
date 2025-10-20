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
 *  Updated:    6/22/19 4:14 PM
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
const react_1 = __importStar(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_html_parser_1 = __importDefault(require("react-html-parser"));
const Avatar_1 = __importDefault(require("components/Avatar/Avatar"));
const helpers_1 = __importDefault(require("lib/helpers"));
const setupImages = parent => {
    const imagesEl = parent.body.querySelectorAll('img:not(.hasLinked)');
    imagesEl.forEach(i => helpers_1.default.setupImageLink(i));
};
const setupLinks = parent => {
    const linksEl = parent.body.querySelectorAll('a');
    linksEl.forEach(i => helpers_1.default.setupLinkWarning(i));
};
class CommentNotePartial extends react_1.default.Component {
    componentDidMount() {
        setupImages(this);
        setupLinks(this);
    }
    componentDidUpdate() {
        setupImages(this);
        setupLinks(this);
    }
    componentWillUnmount() { }
    render() {
        const { ticketSubject, comment, isNote, dateFormat, onEditClick, onRemoveClick } = this.props;
        const dateFormatted = helpers_1.default.formatDate(comment.date, dateFormat);
        return (<div className='ticket-comment'>
        <Avatar_1.default image={comment.owner.image} userId={comment.owner._id}/>
        <div className='issue-text'>
          <h3>Re: {ticketSubject}</h3>
          <a className='comment-email-link' href={`mailto:${comment.owner.email}`}>
            {comment.owner.fullname} &lt;{comment.owner.email}&gt;
          </a>
          <br />
          <time dateTime={dateFormatted} title={dateFormatted} data-uk-tooltip='{delay: 200}'>
            {helpers_1.default.calendarDate(comment.date)}
          </time>

          <br />
          {isNote && <span className='uk-badge uk-badge-small nomargin-left-right text-white'>NOTE</span>}

          <div className='comment-body' style={{ marginTop: 10 }} ref={r => (this.body = r)}>
            {isNote && <react_1.Fragment>{(0, react_html_parser_1.default)(comment.note)}</react_1.Fragment>}
            {!isNote && <react_1.Fragment>{(0, react_html_parser_1.default)(comment.comment)}</react_1.Fragment>}
          </div>
        </div>
        {this.props.ticketStatus !== 3 && (<div className='comment-actions'>
            {helpers_1.default.hasPermOverRole(comment.owner.role, null, 'comments:delete', true) && (<div className='remove-comment' onClick={onRemoveClick}>
                <i className='material-icons'>&#xE5CD;</i>
              </div>)}
            {helpers_1.default.hasPermOverRole(comment.owner.role, null, 'comments:update', true) && (<div className='edit-comment' onClick={onEditClick}>
                <i className='material-icons'>&#xE254;</i>
              </div>)}
          </div>)}
      </div>);
    }
}
CommentNotePartial.propTypes = {
    ticketStatus: prop_types_1.default.number.isRequired,
    ticketSubject: prop_types_1.default.string.isRequired,
    comment: prop_types_1.default.object.isRequired,
    dateFormat: prop_types_1.default.string.isRequired,
    isNote: prop_types_1.default.bool.isRequired,
    onEditClick: prop_types_1.default.func.isRequired,
    onRemoveClick: prop_types_1.default.func.isRequired
};
CommentNotePartial.defaultProps = {
    isNote: false
};
exports.default = CommentNotePartial;
