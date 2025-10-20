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
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
const axios_1 = __importDefault(require("api/axios"));
const moment_timezone_1 = __importDefault(require("moment-timezone"));
const accounts_1 = require("actions/accounts");
const common_1 = require("actions/common");
const PageTitle_1 = __importDefault(require("components/PageTitle"));
const PageContent_1 = __importDefault(require("components/PageContent"));
const TruCard_1 = __importDefault(require("components/TruCard"));
const Avatar_1 = __importDefault(require("components/Avatar/Avatar"));
const Button_1 = __importDefault(require("components/Button"));
const Spacer_1 = __importDefault(require("components/Spacer"));
const TruTabWrapper_1 = __importDefault(require("components/TruTabs/TruTabWrapper"));
const TruTabSelectors_1 = __importDefault(require("components/TruTabs/TruTabSelectors"));
const TruTabSelector_1 = __importDefault(require("components/TruTabs/TruTabSelector"));
const TruTabSection_1 = __importDefault(require("components/TruTabs/TruTabSection"));
const Input_1 = __importDefault(require("components/Input"));
const QRCode_1 = __importDefault(require("components/QRCode"));
const TruAccordion_1 = __importDefault(require("components/TruAccordion"));
const SingleSelect_1 = __importDefault(require("components/SingleSelect"));
const helpers_1 = __importDefault(require("lib/helpers"));
const RGrid_1 = __importDefault(require("components/RGrid"));
const react_helmet_async_1 = require("react-helmet-async");
const TitleContext_1 = __importDefault(require("app/TitleContext"));
let ProfileContainer = class ProfileContainer extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.editingProfile = false;
        this.fullname = null;
        this.title = null;
        this.email = null;
        this.workNumber = null;
        this.mobileNumber = null;
        this.companyName = null;
        this.facebookUrl = null;
        this.linkedinUrl = null;
        this.twitterUrl = null;
        // Security
        // -- Password
        this.currentPassword = null;
        this.newPassword = null;
        this.confirmPassword = null;
        // -- Two Factor
        this.l2Key = null;
        this.l2URI = null;
        this.l2Step2 = null;
        this.l2ShowCantSeeQR = null;
        this.l2VerifyText = null;
        // Prefs
        this.timezone = null;
        this.onTimezoneSelectChange = e => {
            this.timezone = e.target.value;
        };
        this.onSaveProfileClicked = e => {
            e.preventDefault();
            if ((this.fullname && this.fullname.length) > 50 || (this.email && this.email.length > 50)) {
                helpers_1.default.UI.showSnackbar('Field length too long', true);
                return;
            }
            if (!this.email)
                this.email = this.props.sessionUser.email;
            if (!this._validateEmail(this.email)) {
                helpers_1.default.UI.showSnackbar('Invalid Email', true);
                return;
            }
            this.props
                .saveProfile({
                _id: this.props.sessionUser._id,
                username: this.props.sessionUser.username,
                fullname: this.fullname,
                title: this.title,
                workNumber: this.workNumber,
                mobileNumber: this.mobileNumber,
                companyName: this.companyName,
                facebookUrl: this.facebookUrl,
                linkedinUrl: this.linkedinUrl,
                twitterUrl: this.twitterUrl,
                preferences: {
                    timezone: this.timezone
                }
            })
                .then(() => {
                this.editingProfile = false;
                helpers_1.default.forceSessionUpdate().then(() => {
                    this.props.setSessionUser();
                    helpers_1.default.UI.showSnackbar('Profile saved successfully.');
                });
            });
        };
        this.onUpdatePasswordClicked = e => {
            e.preventDefault();
            if (!this.currentPassword || !this.newPassword || !this.confirmPassword) {
                helpers_1.default.UI.showSnackbar('Invalid Form Data');
                return;
            }
            if (this.currentPassword.length < 4 || this.newPassword.length < 4 || this.confirmPassword.length < 4) {
                helpers_1.default.UI.showSnackbar('Password length is too short', true);
                return;
            }
            if (this.currentPassword.length > 255 || this.newPassword.length > 255 || this.confirmPassword.length > 255) {
                helpers_1.default.UI.showSnackbar('Password length is too long', true);
                return;
            }
            axios_1.default
                .post('/api/v2/accounts/profile/update-password', {
                currentPassword: this.currentPassword,
                newPassword: this.newPassword,
                confirmPassword: this.confirmPassword
            })
                .then(res => {
                if (res.data && res.data.success) {
                    helpers_1.default.UI.showSnackbar('Password Updated Successfully');
                    setTimeout(() => {
                        window.location.reload();
                    }, 1000);
                }
            })
                .catch(error => {
                let errorMsg = 'Invalid Request';
                if (error && error.response && error.response.data && error.response.data.error)
                    errorMsg = error.response.data.error;
                helpers_1.default.UI.showSnackbar(errorMsg, true);
            });
        };
        this.onEnableMFAClicked = e => {
            e.preventDefault();
            this.props
                .genMFA({
                _id: this.props.sessionUser._id,
                username: this.props.sessionUser.username
            })
                .then(res => {
                this.l2Key = res.key;
                this.l2URI = res.uri;
                this.l2Step2 = true;
            });
        };
        this.onVerifyMFAClicked = e => {
            e.preventDefault();
            axios_1.default
                .post('/api/v2/accounts/profile/mfa/verify', {
                tOTPKey: this.l2Key,
                code: this.l2VerifyText
            })
                .then(res => {
                if (res.data && res.data.success) {
                    // Refresh Session User
                    this.props.setSessionUser();
                    this.l2Step2 = null;
                    this.l2ShowCantSeeQR = null;
                }
            })
                .catch(e => {
                if (e.response && e.response.data && e.response.data.error) {
                    helpers_1.default.UI.showSnackbar(e.response.data.error, true);
                }
            });
        };
        this.onDisableMFAClicked = e => {
            e.preventDefault();
            const onVerifyComplete = success => {
                if (success) {
                    this.l2Step2 = null;
                    this.l2ShowCantSeeQR = null;
                    this.props.setSessionUser();
                }
            };
            this.props.showModal('PASSWORD_PROMPT', { user: this.props.sessionUser, onVerifyComplete });
        };
        (0, mobx_1.makeObservable)(this);
    }
    componentDidMount() {
        // This will update the profile with the latest values
        this.props.setSessionUser();
    }
    componentDidUpdate(prevProps, prevState, snapshot) {
        // This should load initial state values
        if (prevProps.sessionUser !== this.props.sessionUser) {
            this.fullname = this.props.sessionUser.fullname;
            this.title = this.props.sessionUser.title;
            this.email = this.props.sessionUser.email;
            this.workNumber = this.props.sessionUser.workNumber;
            this.mobileNumber = this.props.sessionUser.mobileNumber;
            this.companyName = this.props.sessionUser.companyName;
            this.facebookUrl = this.props.sessionUser.facebookUrl;
            this.linkedinUrl = this.props.sessionUser.linkedinUrl;
            this.twitterUrl = this.props.sessionUser.twitterUrl;
            if (this.props.sessionUser.preferences) {
                this.timezone = this.props.sessionUser.preferences.timezone;
            }
        }
    }
    _validateEmail(email) {
        if (!email)
            return false;
        return email
            .toString()
            .toLowerCase()
            .match(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
    }
    _getTimezones() {
        return moment_timezone_1.default.tz
            .names()
            .map(function (name) {
            const year = new Date().getUTCFullYear();
            const timezoneAtBeginningOfyear = moment_timezone_1.default.tz(year + '-01-01', name);
            return {
                utc: timezoneAtBeginningOfyear.utcOffset(),
                text: '(GMT' + timezoneAtBeginningOfyear.format('Z') + ') ' + name,
                value: name
            };
        })
            .sort(function (a, b) {
            return a.utc - b.utc;
        });
    }
    render() {
        // return (
        //   <div>
        //     <PageTitle title={'Dashboard'} />
        //     <PageContent>
        //       <RGrid />
        //     </PageContent>
        //   </div>
        // )
        if (!this.props.sessionUser)
            return <div />;
        const InfoItem = ({ label, prop, paddingLeft, paddingRight, isRequired, onUpdate }) => {
            return (<div style={{ width: '33%', paddingRight: paddingRight, paddingLeft: paddingLeft }}>
          <label style={{ cursor: 'default', fontSize: '13px', fontWeight: 400, marginRight: 15 }}>
            {label}
            {isRequired && <span style={{ color: 'red' }}>*</span>}
          </label>
          <Spacer_1.default top={5} bottom={0}/>
          {this.editingProfile && <Input_1.default defaultValue={prop || ''} onChange={onUpdate}/>}
          {!this.editingProfile && (<p style={{
                        fontSize: '14px',
                        lineHeight: '21px',
                        margin: 0,
                        fontWeight: 600,
                        textOverflow: 'ellipsis',
                        overflow: 'hidden'
                    }}>
              {prop || '-'}
            </p>)}
        </div>);
        };
        return (<>
        <TitleContext_1.default.Consumer>
          {({ title }) => (<react_helmet_async_1.Helmet>
              <title>{title} Profile</title>
            </react_helmet_async_1.Helmet>)}
        </TitleContext_1.default.Consumer>
        <PageTitle_1.default title={'Profile'}/>
        <PageContent_1.default>
          <TruCard_1.default header={<div />} hover={false} content={<>
                <div className={'uk-position-relative'}>
                  <Avatar_1.default userId={this.props.sessionUser._id} image={this.props.sessionUser.image} enableImageUpload={true} username={this.props.sessionUser.username} socket={this.props.socket} showOnlineBubble={false} showBorder={true} size={72}/>
                  <div className={'uk-clearfix'} style={{ paddingLeft: 85 }}>
                    <h2 className={'ml-15'} style={{ fontSize: 24, lineHeight: '36px', letterSpacing: '0.5px', fontWeight: 600 }}>
                      {this.props.sessionUser.fullname}
                    </h2>
                    <p className={'ml-15'} style={{ lineHeight: '9px' }}>
                      <span style={{ marginRight: 10 }}>{this.props.sessionUser.email}</span>|
                      <span style={{ margin: '0 10px' }}>{this.props.sessionUser.title}</span>|
                      <span style={{
                    boxSizing: 'border-box',
                    margin: '0 10px',
                    padding: '5px 8px',
                    background: '#d9eeda',
                    border: '1px solid #b5dfb7',
                    borderRadius: 3,
                    color: '#4caf50'
                }}>
                        {this.props.sessionUser.role.name.toUpperCase()}
                      </span>
                    </p>
                  </div>
                  <Button_1.default text={'Edit Profile'} small={true} waves={true} style={'primary'} styleOverride={{ position: 'absolute', top: '5px', right: 5 }} disabled={this.editingProfile} onClick={() => {
                    this.fullname = this.props.sessionUser.fullname;
                    this.editingProfile = !this.editingProfile;
                }}/>
                </div>
              </>}/>
          <Spacer_1.default />
          <TruCard_1.default hover={false} content={<div>
                <TruTabWrapper_1.default style={{ padding: '0' }}>
                  <TruTabSelectors_1.default showTrack={true}>
                    <TruTabSelector_1.default selectorId={0} label={'Profile'} active={true}/>
                    <TruTabSelector_1.default selectorId={1} label={'Security'}/>
                    <TruTabSelector_1.default selectorId={2} label={'Preferences'}/>
                  </TruTabSelectors_1.default>
                  <TruTabSection_1.default sectionId={0} active={true} style={{ minHeight: 480 }}>
                    <div style={{ maxWidth: 900, padding: '10px 25px' }}>
                      <h4 style={{ marginBottom: 15 }}>Work Information</h4>
                      <div style={{ display: 'flex' }}>
                        <InfoItem label={'Name'} prop={this.props.sessionUser.fullname} paddingLeft={0} paddingRight={30} isRequired={true} onUpdate={val => (this.fullname = val)}/>
                        <InfoItem label={'Title'} prop={this.props.sessionUser.title} paddingLeft={30} paddingRight={30} onUpdate={val => (this.title = val)}/>
                        <InfoItem label={'Company Name'} prop={this.props.sessionUser.companyName} paddingRight={0} paddingLeft={30} onUpdate={val => (this.companyName = val)}/>
                      </div>
                      <div style={{ display: 'flex', marginTop: 25 }}>
                        <InfoItem label={'Work Number'} prop={this.props.sessionUser.workNumber} paddingRight={30} paddingLeft={0} onUpdate={val => (this.workNumber = val)}/>
                        <InfoItem label={'Mobile Number'} prop={this.props.sessionUser.mobileNumber} paddingLeft={30} paddingRight={0} onUpdate={val => (this.mobileNumber = val)}/>
                      </div>
                      <Spacer_1.default top={25} bottom={25} showBorder={true}/>
                      <h4 style={{ marginBottom: 15 }}>Other Information</h4>
                      <div style={{ display: 'flex', marginTop: 25 }}>
                        <InfoItem label={'Facebook Url'} prop={this.props.sessionUser.facebookUrl} paddingLeft={0} paddingRight={30} onUpdate={val => (this.facebookUrl = val)}/>
                        <InfoItem label={'LinkedIn Url'} prop={this.props.sessionUser.linkedinUrl} paddingLeft={30} paddingRight={30} onUpdate={val => (this.linkedinUrl = val)}/>
                        <InfoItem label={'Twitter Url'} prop={this.props.sessionUser.twitterUrl} paddingLeft={30} paddingRight={0} onUpdate={val => (this.twitterUrl = val)}/>
                      </div>
                      {this.editingProfile && (<div className={'uk-display-flex uk-margin-large-top'}>
                          <Button_1.default text={'Save'} style={'primary'} small={true} onClick={e => this.onSaveProfileClicked(e)}/>
                          <Button_1.default text={'Cancel'} small={true} onClick={() => (this.editingProfile = false)}/>
                        </div>)}
                    </div>
                  </TruTabSection_1.default>
                  <TruTabSection_1.default sectionId={1} style={{ minHeight: 480 }}>
                    <div style={{ maxWidth: 600, padding: '25px 0' }}>
                      <TruAccordion_1.default headerContent={'Change Password'} content={<div>
                            <form onSubmit={e => this.onUpdatePasswordClicked(e)}>
                              <div className={'uk-alert uk-alert-warning'} style={{ display: 'flex', alignItems: 'center' }}>
                                <i className='material-icons mr-10' style={{ opacity: 0.5 }}>
                                  info
                                </i>
                                <p style={{ lineHeight: '18px', color: 'rgba(0, 0, 0, 0.5)' }}>
                                  After changing your password, you will be logged out of all sessions.
                                </p>
                              </div>
                              <div>
                                <div className={'uk-margin-medium-bottom'}>
                                  <label>Current Password</label>
                                  <Input_1.default type={'password'} onChange={v => (this.currentPassword = v)}/>
                                </div>
                                <div className={'uk-margin-medium-bottom'}>
                                  <label>New Password</label>
                                  <Input_1.default type={'password'} onChange={v => (this.newPassword = v)}/>
                                </div>
                                <div className={'uk-margin-medium-bottom'}>
                                  <label>Confirm Password</label>
                                  <Input_1.default type={'password'} onChange={v => (this.confirmPassword = v)}/>
                                </div>
                              </div>
                              <div>
                                <Button_1.default type={'submit'} text={'Update Password'} style={'primary'} small={true} extraClass={'uk-width-1-1'} onClick={e => this.onUpdatePasswordClicked(e)}/>
                              </div>
                            </form>
                          </div>}/>
                      <TruAccordion_1.default headerContent={'Two-Factor Authentication'} content={<div>
                            {!this.props.sessionUser.hasL2Auth && (<div>
                                {!this.l2Step2 && (<div>
                                    <h4 style={{ fontWeight: 500 }}>Two-factor authentication is not enabled yet</h4>
                                    <p style={{ fontSize: '12px', fontWeight: 400 }}>
                                      Enabling two-factor authentication adds an extra layer of security to your
                                      accounts. Once enabled, you will be required to enter both your password and an
                                      authentication code in order to sign into your account. After you successfully
                                      enable two-factor authentication, you will not be able to login unless you enter
                                      the correct authentication code.
                                    </p>
                                    <div>
                                      <Button_1.default text={'Enable'} style={'primary'} small={true} waves={true} onClick={e => this.onEnableMFAClicked(e)}/>
                                    </div>
                                  </div>)}
                                {this.l2Step2 && (<div style={{ display: 'flex', justifyContent: 'center' }}>
                                    <div style={{ width: 400 }}>
                                      <div style={{ display: 'flex', marginTop: 15, flexDirection: 'column' }}>
                                        <p style={{ fontWeight: 500, marginBottom: 40 }}>
                                          Scan the QR code below using any authenticator app such as Authy, Google
                                          Authenticator, LastPass Authenticator, Microsoft Authenticator
                                        </p>
                                        <div style={{ alignSelf: 'center', marginBottom: 40 }}>
                                          <div>
                                            <QRCode_1.default size={180} code={this.l2URI || 'INVALID_CODE'} css={{ marginBottom: 5 }}/>
                                            <a href='#' style={{
                                display: 'inline-block',
                                fontSize: '12px',
                                width: '100%',
                                textAlign: 'right'
                            }} onClick={e => {
                                e.preventDefault();
                                this.l2ShowCantSeeQR = true;
                            }}>
                                              Can&apos;t scan the QR code?
                                            </a>
                                          </div>
                                        </div>
                                        {this.l2ShowCantSeeQR && (<div style={{ alignSelf: 'center', marginBottom: 15 }}>
                                            <p style={{ fontSize: '13px' }}>
                                              If you are unable to scan the QR code, open the authenticator app and
                                              select the option that allows you to enter the below key manually.
                                            </p>
                                            <p style={{ textAlign: 'center' }}>
                                              <span style={{
                                    display: 'inline-block',
                                    padding: '5px 25px',
                                    background: 'white',
                                    color: 'black',
                                    fontWeight: 500,
                                    border: '1px solid rgba(0,0,0,0.1)'
                                }}>
                                                {this.l2Key}
                                              </span>
                                            </p>
                                          </div>)}
                                        <p style={{ fontWeight: 500 }}>
                                          After scanning the QR code, enter the 6-digit verification code below to
                                          activate two-factor authentication on your account.
                                        </p>
                                        <label>Verification Code</label>
                                        <Input_1.default type={'text'} onChange={val => (this.l2VerifyText = val)}/>
                                        <div style={{ marginTop: 25 }}>
                                          <Button_1.default text={'Verify and continue'} style={'primary'} small={true} waves={true} extraClass={'uk-width-1-1'} onClick={e => this.onVerifyMFAClicked(e)}/>
                                        </div>
                                      </div>
                                    </div>
                                  </div>)}
                              </div>)}
                            {this.props.sessionUser.hasL2Auth && (<div>
                                <h4 style={{ fontWeight: 500 }}>
                                  Two-factor authentication is{' '}
                                  <span className={'uk-text-success'} style={{ fontWeight: 600 }}>
                                    enabled
                                  </span>
                                </h4>
                                <p style={{ fontSize: '12px' }}>
                                  By disabling two-factor authentication, your account will be protected with only your
                                  password.
                                </p>
                                <div>
                                  <Button_1.default text={'Disable'} style={'danger'} small={true} onClick={e => this.onDisableMFAClicked(e)}/>
                                </div>
                              </div>)}
                          </div>}/>
                    </div>
                  </TruTabSection_1.default>
                  <TruTabSection_1.default sectionId={2} style={{ minHeight: 480 }}>
                    <div style={{ maxWidth: 450, padding: '10px 25px' }}>
                      <h4 style={{ marginBottom: 15 }}>UI Preferences</h4>
                      <div className={'uk-clearfix uk-margin-large-bottom'}>
                        <label style={{ fontSize: '13px' }}>Timezone</label>
                        <SingleSelect_1.default items={this._getTimezones()} defaultValue={this.timezone || undefined} onSelectChange={e => this.onTimezoneSelectChange(e)}/>
                      </div>
                      <div>
                        <Button_1.default text={'Save Preferences'} style={'primary'} small={true} type={'button'} onClick={e => this.onSaveProfileClicked(e)}/>
                      </div>
                    </div>
                  </TruTabSection_1.default>
                </TruTabWrapper_1.default>
              </div>}/>
        </PageContent_1.default>
      </>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ProfileContainer.prototype, "editingProfile", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ProfileContainer.prototype, "fullname", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ProfileContainer.prototype, "title", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ProfileContainer.prototype, "email", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ProfileContainer.prototype, "workNumber", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ProfileContainer.prototype, "mobileNumber", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ProfileContainer.prototype, "companyName", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ProfileContainer.prototype, "facebookUrl", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ProfileContainer.prototype, "linkedinUrl", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ProfileContainer.prototype, "twitterUrl", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ProfileContainer.prototype, "currentPassword", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ProfileContainer.prototype, "newPassword", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ProfileContainer.prototype, "confirmPassword", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ProfileContainer.prototype, "l2Key", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ProfileContainer.prototype, "l2URI", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ProfileContainer.prototype, "l2Step2", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ProfileContainer.prototype, "l2ShowCantSeeQR", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ProfileContainer.prototype, "l2VerifyText", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ProfileContainer.prototype, "timezone", void 0);
ProfileContainer = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], ProfileContainer);
ProfileContainer.propTypes = {
    sessionUser: prop_types_1.default.object,
    setSessionUser: prop_types_1.default.func.isRequired,
    socket: prop_types_1.default.object.isRequired,
    showModal: prop_types_1.default.func.isRequired,
    hideModal: prop_types_1.default.func.isRequired,
    saveProfile: prop_types_1.default.func.isRequired,
    genMFA: prop_types_1.default.func.isRequired
};
const mapStateToProps = state => ({
    sessionUser: state.shared.sessionUser,
    socket: state.shared.socket
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { showModal: common_1.showModal, hideModal: common_1.hideModal, saveProfile: accounts_1.saveProfile, setSessionUser: common_1.setSessionUser, genMFA: accounts_1.genMFA })(ProfileContainer);
