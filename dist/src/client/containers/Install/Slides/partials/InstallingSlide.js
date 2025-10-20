"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const Slide_1 = __importDefault(require("containers/Install/Slides/Slide"));
const InstallingSlide = () => {
    return (<Slide_1.default id={'installingSlide'}>
      <h2 style={{ marginBottom: 25 }}>Installing...</h2>
      <p style={{ textAlign: 'left' }}>
        Putting it all together. Trudesk is currently building itself and powering up its engine. Please wait, this may
        take a minute.
      </p>
      <div className='loader'>
        <svg style={{ width: 140 }} viewBox='0 0 288.9 70.1'>
          <line className='l1' x1='0' y1='0' x2='288' y2='0'></line>
        </svg>
      </div>
    </Slide_1.default>);
};
InstallingSlide.propTypes = {};
exports.default = InstallingSlide;
