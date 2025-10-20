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
 *  Updated:    2/7/19 12:07 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const mailer_1 = __importDefault(require("./mailer"));
const mailerCheck_1 = __importDefault(require("./mailerCheck"));
const mailerSettingsTemplates_1 = __importDefault(require("containers/Settings/Mailer/mailerSettingsTemplates"));
class MailerSettingsContainer extends react_1.default.Component {
    render() {
        const { active } = this.props;
        return (<div className={active ? 'active' : 'hide'}>
        <mailerSettingsTemplates_1.default />
        <mailer_1.default />
        <mailerCheck_1.default />
      </div>);
    }
}
MailerSettingsContainer.propTypes = {
    active: prop_types_1.default.bool.isRequired
};
exports.default = MailerSettingsContainer;
