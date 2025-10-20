"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const Slide_1 = __importDefault(require("containers/Install/Slides/Slide"));
const SavingConfigSlide = () => {
    return (<Slide_1.default id={'savingConfig'}>
      <h2 style={{ marginBottom: 25 }}>Saving Configuration...</h2>
      <p style={{ textAlign: 'left' }}>
        Currently writing trudesk configuration file to an existing MongoDB connection. Please wait, this should only
        take a second.
      </p>
      <div className='loader'>
        <svg style={{ width: 140 }} viewBox='0 0 288.9 70.1'>
          <line className='l1' x1='0' y1='0' x2='288' y2='0'></line>
        </svg>
      </div>
    </Slide_1.default>);
};
SavingConfigSlide.propTypes = {};
exports.default = SavingConfigSlide;
