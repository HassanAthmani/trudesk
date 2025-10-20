"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const Slide_1 = __importDefault(require("containers/Install/Slides/Slide"));
const WelcomeSlide = ({ slidesEl }) => {
    return (<Slide_1.default hidden={false}>
      <h2 style={{ marginBottom: 18 }}>Welcome</h2>
      <p>
        Let&apos;s get you up and running. Let&apos;s guide you through the process of installing Trudesk. Don&apos;t
        worry, it&apos;s pretty painless.
      </p>

      <button className='btn md-btn md-btn-wave md-btn-success' onClick={() => slidesEl.current?.advanceSlides()}>
        Let&apos;s Start
      </button>
    </Slide_1.default>);
};
WelcomeSlide.propTypes = {
    slidesEl: prop_types_1.default.any
};
exports.default = WelcomeSlide;
