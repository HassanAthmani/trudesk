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
 *  Author:     Chris Brame
 *  Updated:    1/20/19 4:46 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const jquery_1 = __importDefault(require("jquery"));
const uikit_1 = __importDefault(require("uikit"));
const helpers_1 = __importDefault(require("lib/helpers"));
class UploadButtonWithX extends react_1.default.Component {
    componentDidMount() {
        const $uploadButton = (0, jquery_1.default)(this.uploadButton);
        const $buttonX = (0, jquery_1.default)(this.buttonX);
        const $uploadSelect = (0, jquery_1.default)(this.uploadSelect);
        const uploadLogoSettings = {
            action: this.props.uploadAction,
            allow: this.props.extAllowed,
            loadstart: function () {
                $uploadButton.text('Uploading...');
                $uploadButton.attr('disabled', true);
                $uploadButton.addClass('disable');
            },
            allcomplete: function () {
                $uploadButton.text('Upload Logo');
                $uploadButton.attr('disabled', false);
                $uploadButton.removeClass('disable');
                helpers_1.default.UI.showSnackbar('Upload Complete. Reloading...', false);
                // remove page refresh once SettingsService merge
                // $('img.site-logo').attr('src', '/assets/topLogo.png?refresh=' + new Date().getTime());
                setTimeout(function () {
                    window.location.reload();
                }, 1000);
                $buttonX.removeClass('hide');
            }
        };
        uikit_1.default.uploadSelect($uploadSelect, uploadLogoSettings);
    }
    render() {
        const { buttonText, showX, onXClick } = this.props;
        return (<div>
        <button ref={x => {
                this.buttonX = x;
            }} className={`md-btn md-btn-danger md-btn-small right ${showX ? '' : 'hide'}`} onClick={onXClick} style={{ marginTop: '8px' }}>
          X
        </button>
        <button ref={button => {
                this.uploadButton = button;
            }} className='uk-form-file md-btn md-btn-small right' style={{ marginTop: '8px', textTransform: 'none' }}>
          {buttonText}
          <input ref={select => {
                this.uploadSelect = select;
            }} type='file'/>
        </button>
      </div>);
    }
}
UploadButtonWithX.propTypes = {
    buttonText: prop_types_1.default.string.isRequired,
    uploadAction: prop_types_1.default.string.isRequired,
    extAllowed: prop_types_1.default.string.isRequired,
    showX: prop_types_1.default.oneOfType([prop_types_1.default.bool, prop_types_1.default.string]),
    onXClick: prop_types_1.default.func
};
exports.default = UploadButtonWithX;
