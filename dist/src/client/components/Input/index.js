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
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
const helpers_1 = __importDefault(require("lib/helpers"));
let Input = class Input extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.value = '';
        this.handleChange = e => {
            this.value = e.target.value;
            if (this.props.onChange)
                this.props.onChange(this.value);
        };
    }
    componentDidMount() {
        helpers_1.default.UI.inputs();
    }
    render() {
        const { id, name, type, defaultValue, showLabel, labelText, innerRef } = this.props;
        return (<div>
        {showLabel && <label htmlFor={id}>{labelText}</label>}
        <input ref={innerRef} className={'md-input'} id={id} name={name} type={type} defaultValue={defaultValue} onChange={e => this.handleChange(e)}/>
      </div>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], Input.prototype, "value", void 0);
Input = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], Input);
Input.propTypes = {
    id: prop_types_1.default.string,
    name: prop_types_1.default.string,
    type: prop_types_1.default.string,
    defaultValue: prop_types_1.default.string,
    onChange: prop_types_1.default.func,
    showLabel: prop_types_1.default.bool,
    labelText: prop_types_1.default.string,
    innerRef: prop_types_1.default.any
};
Input.defaultProps = {
    type: 'text',
    showLabel: false
};
exports.default = Input;
