"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const Slide_1 = __importDefault(require("containers/Install/Slides/Slide"));
const axios_1 = __importDefault(require("axios"));
const RestartSlide = () => {
    const restartTrudesk = e => {
        const element = e.target;
        if (!element)
            return;
        element.classList.add('hide');
        element.parentElement.querySelector('h2').innerHTML = 'Restarting...';
        element.parentElement.querySelector('p').innerHTML = "I'm restarting now... Give me about 10 seconds!";
        element.parentElement.querySelector('p').style.textAlign = 'center';
        setTimeout(() => {
            window.location.reload();
        }, 10000);
        axios_1.default.post('/install/restart');
    };
    return (<Slide_1.default id={'restartSlide'}>
      <h2 style={{ marginBottom: 25 }}>Time to Restart</h2>
      <p style={{ textAlign: 'left' }}>
        <i>So here we are, together sharpening a knife.</i> Trudesk needs to restart to come out of install mode. Just
        restart it and you should get a login screen. (hopefully)!
      </p>
      <button className='btn md-btn md-btn-wave' type='button' onClick={e => restartTrudesk(e)}>
        restart me!
      </button>
    </Slide_1.default>);
};
RestartSlide.propTypes = {};
exports.default = RestartSlide;
