"use strict";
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
const react_redux_1 = require("react-redux");
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
const clsx_1 = __importDefault(require("clsx"));
const socketEventConsts_1 = require("serverSocket/socketEventConsts");
let BackupRestoreOverlay = class BackupRestoreOverlay extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.overlayActive = false;
        (0, mobx_1.makeObservable)(this);
        this.onShowRestoreOverlay = this.onShowRestoreOverlay.bind(this);
        this.onRestoreComplete = this.onRestoreComplete.bind(this);
    }
    componentDidMount() {
        this.props.socket.on(socketEventConsts_1.BACKUP_RESTORE_UI_SHOW_OVERLAY, this.onShowRestoreOverlay);
        this.props.socket.on(socketEventConsts_1.BACKUP_RESTORE_UI_COMPLETE, this.onRestoreComplete);
    }
    componentWillUnmount() {
        this.props.socket.off(socketEventConsts_1.BACKUP_RESTORE_UI_SHOW_OVERLAY, this.onShowRestoreOverlay);
        this.props.socket.off(socketEventConsts_1.BACKUP_RESTORE_UI_COMPLETE, this.onRestoreComplete);
    }
    onShowRestoreOverlay() {
        this.overlayActive = true;
    }
    onRestoreComplete() {
        location.reload();
    }
    render() {
        return (<div id='restoreBackupOverlay' className={(0, clsx_1.default)('loader-wrapper', !this.overlayActive && 'hide')} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: '#ddd', zIndex: 999998 }}>
        <div className='page-center'>
          <h1 className='text-light' style={{ color: '#444' }}>
            Restore in Progress...
          </h1>
          <div className='uk-progress uk-progress-striped uk-progress-accent uk-active' style={{ height: '31px' }}>
            <div className='uk-progress-bar' style={{ width: '100%' }}/>
          </div>
        </div>
      </div>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], BackupRestoreOverlay.prototype, "overlayActive", void 0);
BackupRestoreOverlay = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], BackupRestoreOverlay);
BackupRestoreOverlay.propTypes = {
    socket: prop_types_1.default.object.isRequired
};
BackupRestoreOverlay.defaultProps = {};
const mapStateToProps = state => ({
    socket: state.shared.socket
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, {})(BackupRestoreOverlay);
