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
 *  Updated:    1/20/19 4:43 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SocketServer = void 0;
const cookie_1 = __importDefault(require("cookie"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const socket_io_1 = require("socket.io");
const config_1 = __importDefault(require("./config"));
const logger_1 = __importDefault(require("./logger"));
const models_1 = require("./models");
const accountImportSocket_1 = __importDefault(require("./socketio/accountImportSocket"));
const backupRestoreSocket_1 = __importDefault(require("./socketio/backupRestoreSocket"));
const chatSocket_1 = __importDefault(require("./socketio/chatSocket"));
const logsSocket_1 = __importDefault(require("./socketio/logsSocket"));
const noticeSocket_1 = __importDefault(require("./socketio/noticeSocket"));
const notificationSocket_1 = __importDefault(require("./socketio/notificationSocket"));
const ticketSocket_1 = __importDefault(require("./socketio/ticketSocket"));
const SocketServer = function (ws) {
    const socketConfig = {
        pingTimeout: config_1.default.get('socket:pingTimeout') ? config_1.default.get('socket:pingTimeout') : 15000,
        pingInterval: config_1.default.get('socket:pingInterval') ? config_1.default.get('socket:pingInterval') : 30000,
        secret: config_1.default.get('tokens:secret') ? config_1.default.get('tokens:secret') : 'trudesk$1234#SessionKeY!2288',
    };
    const io = new socket_io_1.Server(ws.server, {
        pingTimeout: socketConfig.pingTimeout,
        pingInterval: socketConfig.pingInterval,
    });
    io.use(function (data, accept) {
        ;
        (async () => {
            try {
                const queryRequest = data.request;
                const _query = queryRequest?._query;
                const extendedSocket = data;
                if (_query.token) {
                    const user = (await models_1.UserModel.findOne({ accessToken: _query.token, deleted: false }));
                    if (user) {
                        logger_1.default.debug('Authenticated socket ' + data.id + ' - ' + user.username);
                        queryRequest.user = user;
                        queryRequest.user.logged_in = true;
                        extendedSocket.token = queryRequest._query.token;
                    }
                    else {
                        data.emit('unauthorized');
                        data.disconnect(true);
                    }
                }
                if (queryRequest && queryRequest.user && queryRequest.user.logged_in) {
                    extendedSocket.user = queryRequest.user;
                    return accept();
                }
                const parsedCookies = cookie_1.default.parse(extendedSocket.handshake?.headers?.cookie);
                const rftJWT = parsedCookies['_rft_'];
                if (!rftJWT) {
                    data.emit('unauthorized');
                    data.disconnect(true);
                    return accept(new Error('Invalid Token'));
                }
                const decoded = jsonwebtoken_1.default.verify(rftJWT, config_1.default.get('tokens:secret'));
                const session = await models_1.SessionModel.findOne({ _id: decoded.s, refreshToken: decoded.r }).populate('user');
                if (!session)
                    throw new Error('Invalid Session');
                queryRequest.user = session.user;
                queryRequest.user.logged_in = true;
                onAuthorizeSuccess(queryRequest, accept);
                // return passportSocketIo.authorize({
                //   key: 'connect.sid',
                //   store: ws.sessionStore,
                //   secret: socketConfig.secret,
                //   success: onAuthorizeSuccess,
                // })(extendedSocket, accept)
            }
            catch (err) {
                data.emit('unauthorized');
                logger_1.default.warn(err.message);
                return accept(err);
            }
        })();
    });
    // io.set('transports', ['polling', 'websocket'])
    io.sockets.on('connection', (socket) => {
        // Register Submodules
        ticketSocket_1.default.register(socket);
        chatSocket_1.default.register(socket);
        notificationSocket_1.default.register(socket);
        noticeSocket_1.default.register(socket);
        accountImportSocket_1.default.register(socket);
        backupRestoreSocket_1.default.register(socket);
        logsSocket_1.default.register(socket);
    });
    global.io = io;
    // Register Event Loop
    global.socketServer = {
        eventLoop: {
            _loop: 0,
            start: () => {
                global.socketServer.eventLoop._loop = setInterval(() => {
                    // The main socket event loop.
                    notificationSocket_1.default.eventLoop();
                    chatSocket_1.default.eventLoop();
                }, 5000);
            },
            stop: () => {
                clearInterval(global.socketServer.eventLoop._loop);
            },
        },
    };
    global.socketServer.eventLoop.start();
    logger_1.default.info('SocketServer Running');
};
exports.SocketServer = SocketServer;
function onAuthorizeSuccess(data, accept) {
    logger_1.default.debug('User successfully connected: ' + data.user.username);
    accept();
}
