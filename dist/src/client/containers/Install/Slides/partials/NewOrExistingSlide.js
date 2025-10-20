"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const Slide_1 = __importDefault(require("containers/Install/Slides/Slide"));
const NewOrExistingSlide = ({ slidesEl, existingClicked }) => {
    return (<Slide_1.default>
      <h2 style={{ marginBottom: 25 }}>Existing Database?</h2>
      <p style={{ textAlign: 'left', margiBottom: 20 }}>
        Is this mongodb connection an existing database or a new database?
      </p>
      <button className='btn md-btn md-btn-wave md-btn-success' type='button' style={{ margin: '0 0 10px 0 !important' }} onClick={() => slidesEl.current?.advanceSlides()}>
        New Database
      </button>
      <button className='btn md-btn md-btn-wave md-btn-primary' type='button' style={{ margin: 0 }} onClick={e => existingClicked(e)}>
        Existing Database
      </button>
    </Slide_1.default>);
};
NewOrExistingSlide.propTypes = {
    slidesEl: prop_types_1.default.any,
    existingClicked: prop_types_1.default.func
};
exports.default = NewOrExistingSlide;
