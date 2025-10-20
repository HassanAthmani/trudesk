"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const common_1 = require("actions/common");
const helpers_1 = __importDefault(require("lib/helpers"));
const ticketSocketEvents_1 = __importDefault(require("lib/socket/ticketSocketEvents"));
const userIdleTimer_1 = __importDefault(require("lib/userIdleTimer"));
class SocketGlobal extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.onSocketInitialized = this.onSocketInitialized.bind(this);
        this.refreshSocketState = this.refreshSocketState.bind(this);
        this.onReconnect = this.onReconnect.bind(this);
        this.onDisconnect = this.onDisconnect.bind(this);
        this.props.initSocket().then(this.onSocketInitialized);
    }
    componentDidMount() {
        if (this.props.socket) {
            this.onSocketInitialized();
            if (!this.props.socket.connected) {
                this.props.socket.connect();
            }
        }
    }
    componentWillUnmount() {
        if (this.props.socket) {
            this.props.socket.off('connect', this.refreshSocketState);
            this.props.socket.off('connecting', this.refreshSocketState);
            this.props.socket.io.off('reconnect', this.onReconnect);
            this.props.socket.off('disconnect', this.onDisconnect);
            this.props.socket.disconnect();
        }
    }
    onSocketInitialized() {
        this.props.socket.on('connect', this.onReconnect);
        this.props.socket.on('connecting', this.refreshSocketState);
        this.props.socket.io.on('reconnect', this.onReconnect);
        this.props.socket.on('disconnect', this.onDisconnect);
        // Load any initial socket stuff
    }
    onDisconnect(socket) {
        helpers_1.default.UI.showDisconnectedOverlay();
        this.refreshSocketState({ socket });
        const self = this;
        this.props.socket.io.removeAllListeners('reconnect_attempt');
        this.props.socket.io.on('reconnect_attempt', function (s) {
            helpers_1.default.UI.showDisconnectedOverlay();
            self.refreshSocketState({ socket: s });
        });
        this.props.socket.removeAllListeners('connect_timeout');
        this.props.socket.on('connect_timeout', function (s) {
            helpers_1.default.UI.showDisconnectedOverlay();
            self.refreshSocketState({ socket: s });
        });
    }
    onReconnect(socket) {
        helpers_1.default.UI.hideDisconnectedOverlay();
        this.props.updateSocket({ socket });
    }
    refreshSocketState(socket) {
        this.props.updateSocket({ socket });
    }
    render() {
        return (<>
        <userIdleTimer_1.default />
        <ticketSocketEvents_1.default />
      </>);
    }
}
SocketGlobal.propTypes = {
    initSocket: prop_types_1.default.func.isRequired,
    updateSocket: prop_types_1.default.func.isRequired,
    socket: prop_types_1.default.object
};
const mapStateToProps = state => ({
    socket: state.shared.socket
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { initSocket: common_1.initSocket, updateSocket: common_1.updateSocket })(SocketGlobal);
