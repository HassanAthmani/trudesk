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
const Slide_1 = __importDefault(require("containers/Install/Slides/Slide"));
const install_helpers_1 = __importDefault(require("containers/Install/install-helpers"));
const CreateAdminSlide = (0, react_1.forwardRef)(({ slidesEl, onValid }, ref) => {
    const adminUsernameField = (0, react_1.useRef)();
    const adminNameField = (0, react_1.useRef)();
    const adminPasswordField = (0, react_1.useRef)();
    const adminConfirmPasswordField = (0, react_1.useRef)();
    const adminEmailField = (0, react_1.useRef)();
    const [adminUsername, setAdminUsername] = (0, react_1.useState)('');
    const [adminPassword, setAdminPassword] = (0, react_1.useState)('');
    const [adminConfirmPassword, setAdminConfirmPassword] = (0, react_1.useState)('');
    const [adminName, setAdminName] = (0, react_1.useState)('');
    const [adminEmail, setAdminEmail] = (0, react_1.useState)('');
    (0, react_1.useImperativeHandle)(ref, () => ({
        getValues
    }));
    const getValues = () => {
        return {
            adminUsername,
            adminPassword,
            adminConfirmPassword,
            adminName,
            adminEmail
        };
    };
    const setFormError = ref => {
        const errorClasses = ['bottom-fix', 'error-color'];
        ref.current?.parentElement.classList.add('has-error');
        ref.current?.parentElement.querySelector('.md-input-bar').classList.add(...errorClasses);
        ref.current?.classList.add('uk-form-danger');
    };
    const clearFormError = ref => {
        const errorClasses = ['bottom-fix', 'error-color'];
        ref.current?.parentElement.classList.remove('has-error');
        ref.current?.parentElement.querySelector('.md-input-bar').classList.remove(...errorClasses);
        ref.current?.classList.remove('uk-form-danger');
    };
    const setupAdminAccount = e => {
        if (install_helpers_1.default.isDoubleClicked(e.target))
            return;
        let usernameValid = false, nameValid = false, passwordValid = false, confirmPasswordValid = false, emailValid = false;
        if (!adminUsername || adminUsername.length < 4)
            setFormError(adminUsernameField);
        else {
            clearFormError(adminUsernameField);
            usernameValid = true;
        }
        if (!adminName || adminName.length < 1)
            setFormError(adminNameField);
        else {
            clearFormError(adminNameField);
            nameValid = true;
        }
        if (!adminPassword || adminPassword.length < 4)
            setFormError(adminPasswordField);
        else {
            clearFormError(adminPasswordField);
            passwordValid = true;
        }
        if (!adminConfirmPassword || adminConfirmPassword !== adminPassword)
            setFormError(adminConfirmPasswordField);
        else {
            clearFormError(adminConfirmPasswordField);
            confirmPasswordValid = true;
        }
        if (!adminEmail || !install_helpers_1.default.validateEmail(adminEmail))
            setFormError(adminEmailField);
        else {
            clearFormError(adminEmailField);
            emailValid = true;
        }
        if (!usernameValid || !nameValid || !passwordValid || !confirmPasswordValid || !emailValid)
            return;
        slidesEl.current?.showSlideWithId('installingSlide');
        setTimeout(() => {
            if (onValid)
                onValid();
        }, 3000);
    };
    return (<Slide_1.default>
      <h2 style={{ marginBottom: 25 }}>Setup Account</h2>
      <p style={{ textAlign: 'left' }}>Now that we got you connected, its time to create an Administrator.</p>

      <form id='adminAccount' className='uk-form-stacked uk-clearfix'>
        <div className='uk-margin-medium-bottom'>
          <label htmlFor='admin-username'>Username</label>
          <input type='text' ref={adminUsernameField} className='md-input' value={adminUsername} onChange={e => setAdminUsername(e.target.value)}/>
        </div>
        <div className='uk-margin-medium-bottom'>
          <label htmlFor='admin-fullname'>Full Name</label>
          <input type='text' ref={adminNameField} className='md-input' value={adminName} onChange={e => setAdminName(e.target.value)}/>
        </div>
        <div className='uk-margin-medium-bottom'>
          <label htmlFor='admin-password'>Password</label>
          <input type='password' ref={adminPasswordField} className='md-input' value={adminPassword} onChange={e => setAdminPassword(e.target.value)}/>
        </div>
        <div className='uk-margin-medium-bottom'>
          <label htmlFor='admin-cpassword'>Confirm Password</label>
          <input type='password' ref={adminConfirmPasswordField} className='md-input' value={adminConfirmPassword} onChange={e => setAdminConfirmPassword(e.target.value)}/>
        </div>
        <div className='uk-margin-medium-bottom'>
          <label htmlFor='admin-email'>Email</label>
          <input type='email' ref={adminEmailField} className='md-input' value={adminEmail} onChange={e => setAdminEmail(e.target.value)}/>
        </div>

        <button className='btn md-btn md-btn-wave md-btn-primary' type='button' onClick={e => setupAdminAccount(e)}>
          Create Admin
        </button>
      </form>
    </Slide_1.default>);
});
CreateAdminSlide.propTypes = {
    slidesEl: prop_types_1.default.any,
    onValid: prop_types_1.default.func
};
CreateAdminSlide.displayName = 'CreateAdminSlide';
exports.default = CreateAdminSlide;
