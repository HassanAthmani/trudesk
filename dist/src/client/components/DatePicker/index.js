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
 *  Updated:    6/23/19 5:52 PM
 *  Copyright (c) 2014-2019 Trudesk, Inc. All rights reserved.
 */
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
const clsx_1 = __importDefault(require("clsx"));
const jquery_1 = __importDefault(require("jquery"));
const helpers_1 = __importDefault(require("lib/helpers"));
class DatePicker extends react_1.default.Component {
    componentDidMount() {
        (0, jquery_1.default)(this.datepicker).on('change.uk.datepicker', e => {
            if (this.props.onChange)
                this.props.onChange(e);
        });
    }
    componentDidUpdate() {
        if (this.props.value)
            (0, jquery_1.default)(this.datepicker).val(helpers_1.default.formatDate(this.props.value, this.props.format));
        if (this.props.value === undefined)
            (0, jquery_1.default)(this.datepicker).val('');
    }
    componentWillUnmount() {
        (0, jquery_1.default)(this.datepicker).off('change.uk.datepicker');
    }
    render() {
        const { value, small, name, validation, readOnly } = this.props;
        return (<react_1.Fragment>
        <input ref={r => (this.datepicker = r)} id={name} name={name} type='text' readOnly className={(0, clsx_1.default)('md-input', small && 'small-font', small && 'p-0')} data-uk-datepicker={`{format:'${this.props.format}'}`} data-validation={validation} style={this.style || { width: '97%' }} defaultValue={value ? helpers_1.default.formatDate(value, this.props.format) : ''}/>
      </react_1.Fragment>);
    }
}
DatePicker.propTypes = {
    format: prop_types_1.default.string.isRequired,
    name: prop_types_1.default.string.isRequired,
    onChange: prop_types_1.default.func,
    value: prop_types_1.default.string,
    small: prop_types_1.default.bool,
    validation: prop_types_1.default.string,
    readOnly: prop_types_1.default.bool
};
DatePicker.defaultProps = {
    small: false,
    validation: 'shortDate',
    readOnly: true
};
exports.default = DatePicker;
