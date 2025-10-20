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
const axios_1 = __importDefault(require("axios"));
const MongoSlide = (0, react_1.forwardRef)(({ slidesEl }, ref) => {
    const [mHost, setMHost] = (0, react_1.useState)('localhost');
    const [mPort, setMPort] = (0, react_1.useState)('27017');
    const [mUsername, setMUsername] = (0, react_1.useState)('trudesk');
    const [mPassword, setMPassword] = (0, react_1.useState)('#TruDesk1$');
    const [mDatabase, setMDatabase] = (0, react_1.useState)('trudesk');
    (0, react_1.useImperativeHandle)(ref, () => ({
        getValues
    }));
    const getValues = () => {
        return {
            mHost,
            mPort,
            mUsername,
            mPassword,
            mDatabase
        };
    };
    const testMongoDBConnection = function (e) {
        if (install_helpers_1.default.isDoubleClicked(e.target))
            return;
        e.target.disabled = true;
        e.target.classList.add('disabled');
        e.target.innerHTML = 'Trying to connect...';
        axios_1.default
            .post('/install/mongotest', {
            host: mHost,
            port: mPort,
            username: mUsername,
            password: mPassword,
            database: mDatabase
        })
            .then(response => {
            if (!response.data.success) {
                install_helpers_1.default.UI.showSnackbar("Couldn't connect; make sure connection is correct.", true);
                e.target.disabled = false;
                e.target.classList.remove('disabled');
                e.target.innerHTML = 'Test Connection';
            }
            else {
                install_helpers_1.default.UI.showSnackbar('MongoDB Connection Successful!', false);
                e.target.innerHTML = 'Connected!';
                // Advance Slide
                if (slidesEl.current) {
                    slidesEl.current?.advanceSlides();
                }
            }
        })
            .catch(err => {
            install_helpers_1.default.UI.showSnackbar("Couldn't connect; make sure connection is correct.", true);
            e.target.disabled = false;
            e.target.classList.remove('disabled');
            e.target.innerHTML = 'Test Connection';
            console.error(err);
        });
    };
    return (<Slide_1.default>
      <h2 style={{ marginBottom: 25 }}>MongoDB Connection</h2>
      <p style={{ textAlign: 'left' }}>
        We&apos;ve got to store the data somewhere. We&apos;ve chosen MongoDB as our backend storage. Just enter your
        connection information below and lets get connected.
      </p>
      <form id='mongoConnection' className='uk-form-stacked uk-clearfix'>
        <div className='uk-margin-medium-bottom'>
          <label htmlFor='mongo-server'>Server</label>
          <input id='mongo-server' name='mongo-server' className='md-input' type='text' value={mHost} onChange={e => setMHost(e.target.value)}/>
        </div>
        <div className='uk-margin-medium-bottom'>
          <label htmlFor='mongo-port'>Port</label>
          <input id='mongo-port' name='mongo-port' className='md-input' type='text' value={mPort} onChange={e => setMPort(e.target.value)}/>
        </div>
        <div className='uk-margin-medium-bottom'>
          <label htmlFor='mongo-username'>Username</label>
          <input id='mongo-username' name='mongo-username' className='md-input' type='text' value={mUsername} onChange={e => setMUsername(e.target.value)}/>
        </div>
        <div className='uk-margin-medium-bottom'>
          <label htmlFor='mongo-password'>Password</label>
          <input id='mongo-password' name='mongo-password' className='md-input' type='password' value={mPassword} onChange={e => setMPassword(e.target.value)}/>
        </div>
        <div className='uk-margin-medium-bottom'>
          <label htmlFor='mongo-database'>Database</label>
          <input id='mongo-database' name='mongo-database' className='md-input' type='text' value={mDatabase} onChange={e => setMDatabase(e.target.value)}/>
        </div>
        <button className='btn md-btn md-btn-wave md-btn-primary' type='button' id='test-mongo-connection' onClick={e => testMongoDBConnection(e)}>
          Test Connection!
        </button>
      </form>
      <a href='https://www.mongodb.com/' className='no-ajaxy' target='_blank' rel={'noreferrer'}>
        What is MongoDB?
      </a>
    </Slide_1.default>);
});
MongoSlide.propTypes = {
    slidesEl: prop_types_1.default.any
};
MongoSlide.displayName = 'MongoSlide';
exports.default = MongoSlide;
