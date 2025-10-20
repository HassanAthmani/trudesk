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
const common_1 = require("actions/common");
const Input_1 = __importDefault(require("components/Input"));
const Button_1 = __importDefault(require("components/Button"));
const BaseModal_1 = __importDefault(require("containers/Modals/BaseModal"));
const axios_1 = __importDefault(require("api/axios"));
const helpers_1 = __importDefault(require("lib/helpers"));
let PasswordPromptModal = class PasswordPromptModal extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.confirmPassword = '';
        this.onVerifyPassword = e => {
            e.preventDefault();
            axios_1.default
                .post('/api/v2/accounts/profile/mfa/disable', {
                confirmPassword: this.confirmPassword
            })
                .then(res => {
                this.props.hideModal();
                if (this.props.onVerifyComplete)
                    this.props.onVerifyComplete(true);
            })
                .catch(error => {
                let errMessage = 'An Error has occurred.';
                if (error.response && error.response.data && error.response.data.error)
                    errMessage = error.response.data.error;
                helpers_1.default.UI.showSnackbar(errMessage, true);
                if (this.props.onVerifyComplete)
                    this.props.onVerifyComplete(false);
            });
        };
        this.passwordRef = (0, react_1.createRef)();
    }
    componentDidMount() {
        if (this.passwordRef.current) {
            helpers_1.default.UI.inputs();
            setTimeout(() => {
                this.passwordRef.current.focus();
            }, 250);
        }
    }
    render() {
        const { titleOverride, textOverride } = this.props;
        return (<BaseModal_1.default options={{ bgclose: false }}>
        <div>
          <h2>{titleOverride || 'Confirm Password'}</h2>
          <p>{textOverride || 'Please confirm your password.'}</p>
        </div>
        <div className={'uk-margin-medium-bottom'}>
          <label>Current Password</label>
          <Input_1.default innerRef={this.passwordRef} name={'current-password'} type={'password'} onChange={val => (this.confirmPassword = val)}/>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button_1.default text={'Cancel'} small={true} flat={true} waves={false} onClick={() => this.props.hideModal()}/>
          <Button_1.default text={'Verify Password'} style={'primary'} small={true} waves={true} onClick={e => this.onVerifyPassword(e)}/>
        </div>
      </BaseModal_1.default>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], PasswordPromptModal.prototype, "confirmPassword", void 0);
PasswordPromptModal = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], PasswordPromptModal);
PasswordPromptModal.propTypes = {
    user: prop_types_1.default.object.isRequired,
    titleOverride: prop_types_1.default.string,
    textOverride: prop_types_1.default.string,
    onVerifyComplete: prop_types_1.default.func.isRequired,
    hideModal: prop_types_1.default.func.isRequired
};
const mapStateToProps = state => ({});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { hideModal: common_1.hideModal })(PasswordPromptModal);
