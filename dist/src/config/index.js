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
 *  Updated:    7/22/22 2:36 AM
 *  Copyright (c) 2014-2022. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkForOldConfig = exports.get = exports.loadConfig = exports.hasConfigFile = exports.trudeskRoot = void 0;
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const nconf_1 = __importDefault(require("nconf"));
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
const nconf_yaml_1 = __importDefault(require("nconf-yaml"));
const chance_1 = __importDefault(require("chance"));
const yaml_1 = __importDefault(require("yaml"));
nconf_1.default.argv().env();
const chance = new chance_1.default();
const trudeskRoot = () => {
    if (fs_1.default.existsSync(path_1.default.resolve('../../', 'node_modules')))
        return '../../';
    else if (fs_1.default.existsSync(path_1.default.resolve('../../../', 'node_modules')))
        return '../../../';
    return './';
};
exports.trudeskRoot = trudeskRoot;
const configFile = path_1.default.resolve((0, exports.trudeskRoot)(), 'config.yml');
const hasConfigFile = () => fs_1.default.existsSync(configFile);
exports.hasConfigFile = hasConfigFile;
const loadConfig = () => {
    nconf_1.default.file({
        file: configFile,
        format: nconf_yaml_1.default
    });
    const jwt = process.env['TRUDESK_JWTSECRET'];
    nconf_1.default.defaults({
        base_dir: path_1.default.resolve((0, exports.trudeskRoot)()),
        trudeskRoot: path_1.default.resolve((0, exports.trudeskRoot)()),
        tokens: {
            secret: jwt || chance.hash() + chance.hash(),
            expires: 900
        }
    });
};
exports.loadConfig = loadConfig;
const get = (item) => {
    return nconf_1.default.get(item);
};
exports.get = get;
// This was here to convert from .json config to .yml...
// Should be removed sooner or later
const checkForOldConfig = () => {
    const oldConfigFile = path_1.default.resolve((0, exports.trudeskRoot)(), 'config.json');
    if (fs_1.default.existsSync(oldConfigFile)) {
        // Convert config to yaml.
        const content = fs_1.default.readFileSync(oldConfigFile);
        const data = JSON.parse(content.toString());
        fs_1.default.writeFileSync(configFile, yaml_1.default.stringify(data));
        // Rename the old config.json to config.json.bk
        fs_1.default.renameSync(oldConfigFile, path_1.default.resolve((0, exports.trudeskRoot)(), 'config.json.bk'));
    }
};
exports.checkForOldConfig = checkForOldConfig;
exports.default = {
    loadConfig: exports.loadConfig,
    get: exports.get,
    checkForOldConfig: exports.checkForOldConfig,
    trudeskRoot: exports.trudeskRoot
};
