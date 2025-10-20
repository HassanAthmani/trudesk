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
 *  Updated:    6/22/19 12:54 PM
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
const react_redux_1 = require("react-redux");
const lodash_1 = require("lodash");
const clsx_1 = __importDefault(require("clsx"));
const axios_1 = __importDefault(require("axios"));
const socketEventConsts_1 = require("serverSocket/socketEventConsts");
const helpers_1 = __importDefault(require("lib/helpers"));
class Avatar extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.onlineBubbleRef = react_1.default.createRef();
        this.overlayRef = react_1.default.createRef();
        this.imageUploadInput = react_1.default.createRef();
        this.onOnlineStatusUpdate = this.onOnlineStatusUpdate.bind(this);
    }
    componentDidMount() {
        if (this.props.showOnlineBubble && this.props.userId)
            this.props.socket.on(socketEventConsts_1.UI_ONLINE_STATUS_UPDATE, this.onOnlineStatusUpdate);
    }
    componentDidUpdate(prevProps, prevState, snapshot) {
        if (!prevProps.showOnlineBubble && this.props.showOnlineBubble && this.props.userId) {
            // Let's release the event just in case, so we don't double bind.
            this.props.socket.off(socketEventConsts_1.UI_ONLINE_STATUS_UPDATE, this.onOnlineStatusUpdate);
            this.props.socket.on(socketEventConsts_1.UI_ONLINE_STATUS_UPDATE, this.onOnlineStatusUpdate);
        }
    }
    componentWillUnmount() {
        this.props.socket.off(socketEventConsts_1.UI_ONLINE_STATUS_UPDATE, this.onOnlineStatusUpdate);
    }
    onOnlineStatusUpdate(data) {
        if (this.onlineBubbleRef.current && this.props.userId) {
            const bubble = this.onlineBubbleRef.current;
            bubble.classList.remove('user-online');
            bubble.classList.remove('user-idle');
            bubble.classList.add('user-offline');
            const onlineUserList = data.sortedUserList;
            const idleUserList = data.sortedIdleList;
            const isOnline = (0, lodash_1.some)(onlineUserList, val => val.user._id.toString() === this.props.userId.toString());
            const isIdle = (0, lodash_1.some)(idleUserList, val => val.user._id.toString() === this.props.userId.toString());
            if (isIdle) {
                bubble.classList.remove('user-offline');
                bubble.classList.remove('user-online');
                bubble.classList.add('user-idle');
            }
            else if (isOnline) {
                bubble.classList.remove('user-offline');
                bubble.classList.remove('user-idle');
                bubble.classList.add('user-online');
            }
        }
    }
    onMouseOver() {
        if (this.overlayRef.current && this.overlayRef.current.classList.contains('uk-hidden')) {
            this.overlayRef.current.classList.remove('uk-hidden');
        }
    }
    onMouseOut() {
        if (this.overlayRef.current && !this.overlayRef.current.classList.contains('uk-hidden'))
            this.overlayRef.current.classList.add('uk-hidden');
    }
    onUploadImageClicked(e) {
        e.preventDefault();
        if (this.imageUploadInput.current) {
            this.imageUploadInput.current.click('click');
        }
    }
    onImageInputChange(e) {
        e.preventDefault();
        if (this.imageUploadInput.current.value === '')
            return;
        const formData = new FormData();
        const imageFile = e.target.files[0];
        formData.append('_id', this.props.userId);
        formData.append('username', this.props.username);
        formData.append('image', imageFile);
        axios_1.default
            .post('/accounts/uploadImage', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        })
            .then(res => {
            if (this.props.socket)
                this.props.socket.emit(socketEventConsts_1.ACCOUNTS_UI_PROFILE_IMAGE_UPDATE, { _id: this.props.userId });
            this.imageUploadInput.current.value = '';
        })
            .catch(error => {
            console.error(error);
            helpers_1.default.UI.showSnackbar(`Error: ${error.message}`, true);
        });
    }
    render() {
        const { style, image, showOnlineBubble, overrideBubbleSize, showLargerBubble, size, showBorder, borderColor, enableImageUpload } = this.props;
        let wrapperStyle = { borderRadius: '50%' };
        if (showBorder) {
            wrapperStyle.borderWidth = 4;
            wrapperStyle.borderStyle = 'solid';
            wrapperStyle.borderColor = 'rgba(0,0,0,0.1)';
        }
        if (borderColor)
            wrapperStyle.borderColor = borderColor;
        if (style)
            wrapperStyle = { ...wrapperStyle, ...style };
        let bubbleSize = size < 50 ? Math.round(size / 2) : 17;
        if (overrideBubbleSize)
            bubbleSize = overrideBubbleSize;
        if (showLargerBubble)
            bubbleSize = 25;
        return (<react_1.Fragment>
        <div className='relative uk-clearfix uk-float-left uk-display-inline-block' style={wrapperStyle} onMouseOver={() => this.onMouseOver()} onMouseOut={() => this.onMouseOut()}>
          {enableImageUpload && (<>
              <form>
                <input ref={this.imageUploadInput} className={'uk-hidden'} type='file' hidden={true} accept={'image/*'} onChange={e => this.onImageInputChange(e)}/>
              </form>
              <div ref={this.overlayRef} className={'uk-hidden'} style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    display: 'flex',
                    alignContent: 'center',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: size,
                    width: size,
                    background: 'rgba(0,0,0,0.2)',
                    borderRadius: '50%',
                    cursor: 'pointer',
                    zIndex: 100
                }} onClick={e => this.onUploadImageClicked(e)}>
                <i className={'material-icons'} style={{ color: '#fff' }}>
                  edit
                </i>
              </div>
            </>)}
          <img className='profile-pic uk-border-circle' style={{ height: size, width: size }} src={`/uploads/users/${image || 'defaultProfile.jpg'}`} alt=''/>
          {showOnlineBubble && (<span ref={this.onlineBubbleRef} className={(0, clsx_1.default)('user-online-status', showLargerBubble && 'user-status-large', 'user-offline', 'uk-border-circle')} style={{ height: bubbleSize, width: bubbleSize }}/>)}
        </div>
      </react_1.Fragment>);
    }
}
Avatar.propTypes = {
    userId: prop_types_1.default.string,
    username: prop_types_1.default.string,
    socket: prop_types_1.default.object.isRequired,
    image: prop_types_1.default.string,
    size: prop_types_1.default.number.isRequired,
    showOnlineBubble: prop_types_1.default.bool,
    showBorder: prop_types_1.default.bool,
    borderColor: prop_types_1.default.string,
    enableImageUpload: prop_types_1.default.bool,
    style: prop_types_1.default.object,
    overrideBubbleSize: prop_types_1.default.number,
    showLargerBubble: prop_types_1.default.bool
};
Avatar.defaultProps = {
    size: 50,
    showOnlineBubble: true,
    showBorder: false,
    enableImageUpload: false,
    showLargerBubble: false
};
const mapStateToProps = state => ({
    socket: state.shared.socket
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, {})(Avatar);
