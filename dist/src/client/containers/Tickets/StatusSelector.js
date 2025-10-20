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
 *  Updated:    6/24/19 6:33 PM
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
const clsx_1 = __importDefault(require("clsx"));
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
const socketEventConsts_1 = require("serverSocket/socketEventConsts");
const statusToName = status => {
    switch (status) {
        case 0:
            return 'New';
        case 1:
            return 'Open';
        case 2:
            return 'Pending';
        case 3:
            return 'Closed';
    }
};
let StatusSelector = class StatusSelector extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.status = null;
        (0, mobx_1.makeObservable)(this);
        this.status = this.props.status;
        this.onDocumentClick = this.onDocumentClick.bind(this);
        this.onUpdateTicketStatus = this.onUpdateTicketStatus.bind(this);
    }
    componentDidMount() {
        document.addEventListener('click', this.onDocumentClick);
        this.props.socket.on(socketEventConsts_1.TICKETS_UI_STATUS_UPDATE, this.onUpdateTicketStatus);
    }
    componentDidUpdate(prevProps) {
        if (prevProps.status !== this.props.status)
            this.status = this.props.status;
    }
    componentWillUnmount() {
        document.removeEventListener('click', this.onDocumentClick);
        this.props.socket.off(socketEventConsts_1.TICKETS_UI_STATUS_UPDATE, this.onUpdateTicketStatus);
    }
    onDocumentClick(e) {
        if (!this.selectorButton.contains(e.target) && this.dropMenu.classList.contains('shown'))
            this.forceClose();
    }
    onUpdateTicketStatus(data) {
        if (this.props.ticketId === data.tid) {
            this.status = data.status;
            if (this.props.onStatusChange)
                this.props.onStatusChange(this.status);
        }
    }
    toggleDropMenu(e) {
        e.stopPropagation();
        if (!this.props.hasPerm)
            return;
        const hasHide = this.dropMenu.classList.contains('hide');
        const hasShown = this.dropMenu.classList.contains('shown');
        hasHide ? this.dropMenu.classList.remove('hide') : this.dropMenu.classList.add('hide');
        hasShown ? this.dropMenu.classList.remove('shown') : this.dropMenu.classList.add('shown');
    }
    forceClose() {
        this.dropMenu.classList.remove('shown');
        this.dropMenu.classList.add('hide');
    }
    changeStatus(status) {
        if (!this.props.hasPerm)
            return;
        this.props.socket.emit(socketEventConsts_1.TICKETS_STATUS_SET, { _id: this.props.ticketId, value: status });
        this.forceClose();
    }
    render() {
        return (<div className='floating-ticket-status'>
        <div title='Change Status' className={(0, clsx_1.default)(`ticket-status`, `ticket-${statusToName(this.status).toLowerCase()}`, this.props.hasPerm && `cursor-pointer`)} onClick={e => this.toggleDropMenu(e)} ref={r => (this.selectorButton = r)}>
          <span>{statusToName(this.status)}</span>
        </div>

        {this.props.hasPerm && (<span className='drop-icon material-icons' style={{ left: 'auto', right: 22, bottom: -18 }}>
            keyboard_arrow_down
          </span>)}

        <div id={'statusSelect'} ref={r => (this.dropMenu = r)} className='hide'>
          <ul>
            <li className='ticket-status ticket-new' onClick={() => this.changeStatus(0)}>
              <span>New</span>
            </li>
            <li className='ticket-status ticket-open' onClick={() => this.changeStatus(1)}>
              <span>Open</span>
            </li>
            <li className='ticket-status ticket-pending' onClick={() => this.changeStatus(2)}>
              <span>Pending</span>
            </li>
            <li className='ticket-status ticket-closed' onClick={() => this.changeStatus(3)}>
              <span>Closed</span>
            </li>
          </ul>
        </div>
      </div>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], StatusSelector.prototype, "status", void 0);
StatusSelector = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], StatusSelector);
StatusSelector.propTypes = {
    ticketId: prop_types_1.default.string.isRequired,
    status: prop_types_1.default.number.isRequired,
    onStatusChange: prop_types_1.default.func,
    hasPerm: prop_types_1.default.bool.isRequired,
    socket: prop_types_1.default.object.isRequired
};
StatusSelector.defaultProps = {
    hasPerm: false
};
exports.default = StatusSelector;
