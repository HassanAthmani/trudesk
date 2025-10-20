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
 *  Updated:    7/23/22 4:42 AM
 *  Copyright (c) 2014-2022. All rights reserved.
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
exports.installServer = void 0;
const body_parser_1 = __importDefault(require("body-parser"));
const express_1 = __importDefault(require("express"));
const express_static_gzip_1 = __importDefault(require("express-static-gzip"));
const path_1 = __importDefault(require("path"));
const serve_favicon_1 = __importDefault(require("serve-favicon"));
const package_json_1 = __importDefault(require("../package.json"));
const config_1 = __importStar(require("./config"));
const controllers = __importStar(require("./controllers"));
const logger_1 = __importDefault(require("./logger"));
const middleware_1 = __importDefault(require("./middleware/middleware"));
const buildsass_1 = __importDefault(require("./sass/buildsass"));
const webserver_1 = require("./webserver");
const installServer = function (callback) {
    const router = express_1.default.Router();
    webserver_1.ExpressApp.use('/assets', express_1.default.static(path_1.default.resolve(__dirname, '../public/uploads/assets')));
    if (global.env === 'production') {
        webserver_1.ExpressApp.use((0, express_static_gzip_1.default)(path_1.default.resolve(config_1.default.trudeskRoot(), 'dist/public'), {
            index: false
        }));
    }
    else
        webserver_1.ExpressApp.use(express_1.default.static(path_1.default.resolve(config_1.default.trudeskRoot(), 'dist/public')));
    webserver_1.ExpressApp.use((0, serve_favicon_1.default)(path_1.default.join(__dirname, '../public/img/favicon.ico')));
    webserver_1.ExpressApp.use(body_parser_1.default.urlencoded({ extended: false }));
    webserver_1.ExpressApp.use(body_parser_1.default.json());
    router.get('/', (_req, res) => {
        return res.redirect('/install');
    });
    router.get('/healthz', (_req, res) => {
        res.status(200).send('OK');
    });
    router.get('/version', (_req, res) => {
        return res.json({ version: package_json_1.default.version });
    });
    router.get('/install', (_req, res) => {
        res.sendFile(path_1.default.resolve((0, config_1.trudeskRoot)(), 'dist/index-install.html'));
    });
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    router.post('/install', middleware_1.default.checkOrigin, controllers.install.install);
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    router.post('/install/elastictest', middleware_1.default.checkOrigin, controllers.install.elastictest);
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    router.post('/install/mongotest', middleware_1.default.checkOrigin, controllers.install.mongotest);
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    router.post('/install/existingdb', middleware_1.default.checkOrigin, controllers.install.existingdb);
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    router.post('/install/restart', middleware_1.default.checkOrigin, controllers.install.restart);
    router.get('*', (_req, res) => {
        return res.redirect('/install');
    });
    webserver_1.ExpressApp.use('/', router);
    buildsass_1.default.buildDefault((err) => {
        if (err) {
            logger_1.default.error(err);
            return callback(err);
        }
        if (!webserver_1.HTTPServer.listening) {
            webserver_1.HTTPServer.listen(webserver_1.Port, '0.0.0.0', () => {
                return callback();
            });
        }
        else {
            return callback();
        }
    });
};
exports.installServer = installServer;
