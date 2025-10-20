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
const ElasticSearchSlide = (0, react_1.forwardRef)(({ slidesEl }, ref) => {
    const [esEnabled, setEsEnabled] = (0, react_1.useState)(false);
    const [esHost, setEsHost] = (0, react_1.useState)('http://localhost');
    const [esPort, setEsPort] = (0, react_1.useState)('9200');
    (0, react_1.useImperativeHandle)(ref, () => ({
        getValues
    }));
    const getValues = () => {
        return {
            esEnabled,
            esHost,
            esPort
        };
    };
    const testElasticSearchConnection = function (e) {
        if (install_helpers_1.default.isDoubleClicked(e.target))
            return;
        e.target.disabled = true;
        e.target.classList.add('disabled');
        e.target.innerHTML = 'Trying to connect...';
        axios_1.default
            .post('/install/elastictest', {
            host: esHost,
            port: esPort
        })
            .then(response => {
            if (!response.data.success) {
                install_helpers_1.default.UI.showSnackbar("Couldn't connect; make sure connection is correct.", true);
                e.target.disabled = false;
                e.target.classList.remove('disabled');
                e.target.innerHTML = 'Test Connection';
            }
            else {
                install_helpers_1.default.UI.showSnackbar('ElasticSearch Connection Successful!', false);
                setEsEnabled(true);
                slidesEl.current?.advanceSlides();
            }
        })
            .catch(err => {
            install_helpers_1.default.UI.showSnackbar("Couldn't connect; make sure connection is correct.", true);
            e.target.disabled = false;
            e.target.classList.remove('disabled');
            e.target.innerHTML = 'Test Connection';
            console.log(err);
        });
    };
    return (<Slide_1.default>
      <h2 style={{ marginBottom: 25 }}>ElasticSearch Connection</h2>
      <p style={{ textAlign: 'left' }}>
        It allows us to search. Its optional, but you should probably set up the connection.
      </p>
      <form id='elasticConnection' className='uk-form-stacked uk-clearfix'>
        <div className='uk-margin-medium-bottom'>
          <label htmlFor='elastic-host'>Server</label>
          <input id='elastic-host' name='elastic-host' className='md-input' type='text' value={esHost} onChange={e => setEsHost(e.target.value)}/>
        </div>
        <div className='uk-margin-medium-bottom'>
          <label htmlFor='elastic-port'>Port</label>
          <input id='elastic-port' name='elastic-port' className='md-input' type='text' value={esPort} onChange={e => setEsPort(e.target.value)}/>
        </div>
        <button className='btn md-btn md-btn-wave md-btn-primary' type='button' onClick={e => testElasticSearchConnection(e)}>
          Test Connection!
        </button>
      </form>

      <div className='uk-clearfix'>
        <a href='#' id='btn-skip-elastic' className='no-ajaxy uk-float-left' onClick={e => {
            e.preventDefault();
            setEsEnabled(false);
            slidesEl.current?.advanceSlides();
        }}>
          Skip ElasticSearch
        </a>
        <a href='https://www.elastic.co/products/elasticsearch' className='no-ajaxy' target='_blank' rel={'noreferrer'}>
          What is ElasticSearch?
        </a>
      </div>
    </Slide_1.default>);
});
ElasticSearchSlide.propTypes = {
    slidesEl: prop_types_1.default.any
};
ElasticSearchSlide.displayName = 'ElasticSearchSlide';
exports.default = ElasticSearchSlide;
