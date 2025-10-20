"use strict";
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
const react_router_dom_1 = require("react-router-dom");
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
const common_1 = require("actions/common");
const accounts_1 = require("actions/accounts");
const Avatar_1 = __importDefault(require("components/Avatar/Avatar"));
const EnableSwitch_1 = __importDefault(require("components/Settings/EnableSwitch"));
const PDropdown_1 = __importDefault(require("components/PDropdown"));
const Spacer_1 = __importDefault(require("components/Spacer"));
const helpers_1 = __importDefault(require("lib/helpers"));
let ProfileDropdownPartial = class ProfileDropdownPartial extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.keyboardShortcutsChecked = true;
        (0, mobx_1.makeObservable)(this);
    }
    componentDidMount() {
        // helpers.ajaxify('#profile-drop')
        if (this.props.sessionUser && this.props.sessionUser.preferences)
            this.keyboardShortcutsChecked = this.props.sessionUser.preferences.keyboardShortcuts;
    }
    componentDidUpdate(prevProps, prevState, snapshot) {
        if (prevProps.sessionUser !== this.props.sessionUser && this.props.sessionUser.preferences) {
            this.keyboardShortcutsChecked = this.props.sessionUser.preferences.keyboardShortcuts;
        }
    }
    onKeyboardShortcutsChanged(e) {
        const checked = e.target.checked;
        this.props
            .saveEditAccount({
            hideSnackbar: true,
            username: this.props.sessionUser.username,
            preferences: {
                keyboardShortcuts: checked
            }
        })
            .then(() => {
            this.props.setSessionUser();
        });
    }
    render() {
        return (<PDropdown_1.default ref={this.props.forwardedRef} id={'profile-drop'} className={'profile-drop'} showTitlebar={false} minHeight={185} // 255 with keyboard shortcuts
         minWidth={350} topOffset={-5} leftOffset={-70} showArrow={false} isListItems={false}>
        <div className={'pdrop-content'}>
          <div className={'user-section padding-15 uk-clearfix'}>
            <div className={'user-info'}>
              <Avatar_1.default image={this.props.sessionUser.image || 'defaultProfile.jpg'} showOnlineBubble={false} style={{ marginLeft: 5, marginRight: 15 }} size={60}/>
              <div className={'user-info-items'}>
                <span className={'uk-text-bold'} style={{ fontSize: '16px', lineHeight: '22px' }}>
                  {this.props.sessionUser.fullname}
                </span>
                <span>{this.props.sessionUser.email}</span>
                <react_router_dom_1.Link to='/profile'>Profile Settings</react_router_dom_1.Link>
              </div>
            </div>
          </div>
          {/*<Spacer showBorder={true} borderSize={1} top={0} bottom={0} />*/}
          {/*<div className={'user-action-items'}>*/}
          {/*  <EnableSwitch*/}
          {/*    label={'Keyboard Shortcuts'}*/}
          {/*    sublabel={*/}
          {/*      <>*/}
          {/*        {this.keyboardShortcutsChecked && (*/}
          {/*          <div className={'sub-label'}>*/}
          {/*            Press <code>?</code> to view{' '}*/}
          {/*            <a href='#' className={'no-ajaxy'}>*/}
          {/*              Shortcuts*/}
          {/*            </a>*/}
          {/*          </div>*/}
          {/*        )}*/}
          {/*      </>*/}
          {/*    }*/}
          {/*    stateName={'keyboard-shortcuts-enable-switch'}*/}
          {/*    checked={this.keyboardShortcutsChecked}*/}
          {/*    onChange={e => this.onKeyboardShortcutsChanged(e)}*/}
          {/*  />*/}
          {/*</div>*/}
          <Spacer_1.default showBorder={true} borderSize={1} top={0} bottom={0}/>
          {/*<div className={'profile-drop-dark-section'}></div>*/}
          {/*<Spacer showBorder={true} borderSize={1} top={0} bottom={0} />*/}
          <div className={'profile-drop-actions'}>
            <div className={'action-logout'}>
              <i className='material-icons'>logout</i>
              <react_router_dom_1.Link to='/logout'>Logout</react_router_dom_1.Link>
            </div>
          </div>
        </div>
        <div className={'pdrop-footer'}>
          <div className='links'>
            <a href='https://forum.trudesk.io' target={'_blank'} rel={'noreferrer'}>
              Community
            </a>
            <span>&middot;</span>
            <a href='#' className={'no-ajaxy'} onClick={e => {
                e.preventDefault();
                helpers_1.default.hideAllpDropDowns();
                this.props.showModal('PRIVACY_POLICY');
            }}>
              Privacy Policy
            </a>
          </div>
        </div>
      </PDropdown_1.default>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ProfileDropdownPartial.prototype, "keyboardShortcutsChecked", void 0);
ProfileDropdownPartial = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], ProfileDropdownPartial);
ProfileDropdownPartial.propTypes = {
    sessionUser: prop_types_1.default.object.isRequired,
    setSessionUser: prop_types_1.default.func.isRequired,
    showModal: prop_types_1.default.func.isRequired,
    saveEditAccount: prop_types_1.default.func.isRequired,
    forwardedRef: prop_types_1.default.any
};
const mapStateToProps = state => ({
    sessionUser: state.shared.sessionUser
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { setSessionUser: common_1.setSessionUser, showModal: common_1.showModal, saveEditAccount: accounts_1.saveEditAccount }, null, { forwardRef: true })(ProfileDropdownPartial);
