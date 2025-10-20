"use strict";
/*
 *       .                             .o8                     oooo
 *    .o8                             "888                     `888
 *  .o888oo oooo d8b oooo  oooo   .oooo888   .ooooo.   .oooo.o  888  oooo
 *    888   `888""8P `888  `888  d88' `888  d88' `88b d88(  "8  888 .8P'
 *    888    888      888   888  888   888  888ooo888 `"Y88b.   888888.
 *    888 .  888      888   888  888   888  888    .o o.  )88b  888 `88b.
 *    "888" d888b     `V88V"V8P' `Y8bod88P" `Y8bod8P' 8""888P' o888o o888o
 *  ========================================================================
 *  Updated:    7/24/19 8:29 PM
 *  Copyright (c) 2019 Trudesk, Inc. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const clsx_1 = __importDefault(require("clsx"));
class FloatingLabel extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.state = {
            value: this.props.value || '',
            isActive: this.props.value
        };
        this.updateValue = this.updateValue.bind(this);
        this.onFocus = this.onFocus.bind(this);
        this.onBlur = this.onBlur.bind(this);
    }
    componentDidUpdate(prevProps) {
        if (prevProps.value !== this.props.value)
            this.setState({
                value: this.props.value
            });
    }
    onFocus(e) {
        if (e.target.value !== '')
            this.setState({
                isActive: true
            });
    }
    onBlur(e) {
        if (e.target.value === '')
            this.setState({
                isActive: false
            });
    }
    updateValue(e) {
        const value = e.target.value;
        this.setState({
            value: value,
            isActive: value !== ''
        }, () => {
            if (this.props.onChange)
                this.props.onChange(value);
        });
        e.preventDefault();
    }
    render() {
        const { placeholder } = this.props;
        return (<div className={(0, clsx_1.default)('FloatLabel', this.state.isActive && 'is-active')}>
        <input onFocus={this.onFocus} onBlur={this.onBlur} placeholder={placeholder} value={this.state.value} {...this.props} onChange={this.updateValue} className={(0, clsx_1.default)('Input-floatLabel FloatLabel-input')}/>
        <label className='FloatLabel-label'>{placeholder}</label>
        {/*{touched && error && <label className='FloatLabel-label'>{placeholder + ' ' + error}</label>}*/}
      </div>);
    }
}
FloatingLabel.propTypes = {
    placeholder: prop_types_1.default.string.isRequired,
    error: prop_types_1.default.string,
    value: prop_types_1.default.string.isRequired,
    onChange: prop_types_1.default.func.isRequired
};
exports.default = FloatingLabel;
