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
 *  Updated:    6/29/19 2:44 AM
 *  Copyright (c) 2014-2019 Trudesk, Inc. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const axios_1 = __importDefault(require("axios"));
class Form extends react_1.default.Component {
    onSubmit(e) {
        e.preventDefault();
        const url = this.props.url;
        const method = this.props.method;
        const data = this.props.data;
        const headers = this.props.headers;
        if (this.props.onBeforeSend && typeof this.props.onBeforeSend === 'function')
            this.props.onBeforeSend(e);
        if (this.props.onValidate) {
            const result = this.props.onValidate(e, data);
            if (!result)
                return;
        }
        (0, axios_1.default)({
            url,
            method,
            data,
            headers: { ...headers }
        })
            .then(res => {
            if (this.props.onCompleted)
                this.props.onCompleted(res);
        })
            .catch(error => {
            if (this.props.onError)
                this.props.onError(error);
            throw error;
        });
    }
    render() {
        // We need to extract all the props that are not valid for an HTML Form
        // eslint-disable-next-line no-unused-vars,@typescript-eslint/no-unused-vars
        const { children, onBeforeSend, onValidate, onCompleted, onError, url, method, data, headers, ...rest } = this.props;
        return (<form onSubmit={e => this.onSubmit(e)} {...rest}>
        {children}
      </form>);
    }
}
Form.propTypes = {
    url: prop_types_1.default.string.isRequired,
    method: prop_types_1.default.string.isRequired,
    data: prop_types_1.default.object,
    headers: prop_types_1.default.object,
    children: prop_types_1.default.any.isRequired,
    onCompleted: prop_types_1.default.func.isRequired,
    onError: prop_types_1.default.func,
    onBeforeSend: prop_types_1.default.func,
    onValidate: prop_types_1.default.func
};
exports.default = Form;
