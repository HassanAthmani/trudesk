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
 *  Updated:    6/23/19 1:25 AM
 *  Copyright (c) 2014-2019 Trudesk, Inc. All rights reserved.
 */
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
const socketEventConsts_1 = require("serverSocket/socketEventConsts");
const Avatar_1 = __importDefault(require("components/Avatar/Avatar"));
const PDropdown_1 = __importDefault(require("components/PDropdown"));
const helpers_1 = __importDefault(require("lib/helpers"));
let AssigneeDropdownPartial = class AssigneeDropdownPartial extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.agents = [];
        (0, mobx_1.makeObservable)(this);
        this.onUpdateAssigneeList = this.onUpdateAssigneeList.bind(this);
    }
    componentDidMount() {
        this.props.socket.on(socketEventConsts_1.TICKETS_ASSIGNEE_LOAD, this.onUpdateAssigneeList);
    }
    componentWillUnmount() {
        this.props.socket.off(socketEventConsts_1.TICKETS_ASSIGNEE_LOAD, this.onUpdateAssigneeList);
    }
    onUpdateAssigneeList(data) {
        this.agents = data || [];
    }
    render() {
        return (<PDropdown_1.default ref={this.props.forwardedRef} title={'Select Assignee'} id={'assigneeDropdown'} className={'opt-ignore-notice'} override={true} leftArrow={true} topOffset={75} leftOffset={35} minHeight={215} rightComponent={<a className={'hoverUnderline no-ajaxy'} onClick={() => {
                    helpers_1.default.hideAllpDropDowns();
                    if (this.props.onClearClick)
                        this.props.onClearClick();
                    this.props.socket.emit(socketEventConsts_1.TICKETS_ASSIGNEE_CLEAR, this.props.ticketId);
                }}>
            Clear Assignee
          </a>}>
        {this.agents.map(agent => {
                return (<li key={agent._id} onClick={() => {
                        if (this.props.onAssigneeClick)
                            this.props.onAssigneeClick({ agent });
                        helpers_1.default.hideAllpDropDowns();
                        this.props.socket.emit(socketEventConsts_1.TICKETS_ASSIGNEE_SET, { _id: agent._id, ticketId: this.props.ticketId });
                    }}>
              <a className='messageNotification no-ajaxy' role='button'>
                <div className='uk-clearfix'>
                  <Avatar_1.default userId={agent._id} image={agent.image} size={50}/>
                  <div className='messageAuthor'>
                    <strong>{agent.fullname}</strong>
                  </div>
                  <div className='messageSnippet'>
                    <span>{agent.email}</span>
                  </div>
                  <div className='messageDate'>{agent.title}</div>
                </div>
              </a>
            </li>);
            })}
      </PDropdown_1.default>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], AssigneeDropdownPartial.prototype, "agents", void 0);
AssigneeDropdownPartial = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], AssigneeDropdownPartial);
AssigneeDropdownPartial.propTypes = {
    ticketId: prop_types_1.default.string.isRequired,
    onClearClick: prop_types_1.default.func,
    onAssigneeClick: prop_types_1.default.func,
    socket: prop_types_1.default.object.isRequired,
    forwardedRef: prop_types_1.default.any.isRequired
};
const mapStateToProps = state => ({
    socket: state.shared.socket
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, {}, null, { forwardRef: true })(AssigneeDropdownPartial);
