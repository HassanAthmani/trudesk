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
 *  Updated:    6/30/19 1:54 AM
 *  Copyright (c) 2014-2019 Trudesk, Inc. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const SessionContext_1 = require("app/SessionContext");
const jwt_decode_1 = __importDefault(require("jwt-decode"));
// eslint-disable-next-line import/no-named-as-default
const lib_history_1 = __importDefault(require("lib/lib-history"));
const axios_1 = __importDefault(require("axios"));
const customAxios = axios_1.default.create();
customAxios.CancelToken = axios_1.default.CancelToken;
customAxios.isCancel = axios_1.default.isCancel;
let isAlreadyFetchingAccessToken = false;
let subscribers = [];
customAxios.interceptors.request.use(async function (config) {
    // Check for expired token
    let token = (0, SessionContext_1.getSession)().token;
    if (token) {
        const decoded = (0, jwt_decode_1.default)(token);
        if (decoded.exp * 1000 < Date.now()) {
            // console.log('Token is expired. We are going to grab a new one')
            try {
                const data = await axios_1.default.post('/api/v2/token').then(res => res.data);
                if (!data.token) {
                    lib_history_1.default.push('/logout');
                    return { ...config, cancelToken: new customAxios.CancelToken(cancel => cancel('Invalid Token!')) };
                }
                token = data.token;
                (0, SessionContext_1.saveSession)(data);
            }
            catch (e) {
                // We couldn't get a new token. Lets logout.
                lib_history_1.default.push('/logout');
                return {
                    ...config,
                    cancelToken: new customAxios.CancelToken(cancel => cancel('Operation was cancelled.'))
                };
            }
        }
        config.headers.Authorization = `Bearer ${token}`;
    }
    // CSRF TOKEN
    const metaTag = document.querySelector('meta[name="csrf-token"]');
    config.headers['CSRF-TOKEN'] = metaTag ? metaTag.getAttribute('content') : '';
    return config;
}, function (error) {
    return Promise.reject(error);
});
customAxios.interceptors.response.use(function (response) {
    return response;
}, function (error) {
    if (axios_1.default.isCancel(error))
        return Promise.reject(error);
    if (isNetworkError(error))
        throw new Error('Unable to Connect to Endpoint');
    const errorResponse = error.response;
    // if (!errorResponse) console.log(error)
    // Enable the below to get a new token on expired token error from the server.
    // (Currently we are doing this on the client in the request interceptor.)
    if (isTokenExpiredError(errorResponse))
        return refreshTokenAndReattemptRequest(error);
    return Promise.reject(error);
});
function isTokenExpiredError(errorResponse) {
    if (errorResponse.status === 401) {
        if (errorResponse.data && errorResponse.data.error && errorResponse.data.error.type === 'exp')
            return true;
        else {
            (0, SessionContext_1.clearSession)();
            // return history.push('/logout')
        }
    }
    return false;
}
function isNetworkError(error) {
    return !!error.isAxiosError && !error.response;
}
customAxios.refreshToken = async function () {
    try {
        if (!isAlreadyFetchingAccessToken) {
            isAlreadyFetchingAccessToken = true;
            const response = await (0, axios_1.default)({
                method: 'post',
                url: '/api/v2/token'
            });
            if (!response.data)
                return Promise.reject(new Error('Invalid Request. [RefreshToken]'));
            const newToken = response.data.token;
            (0, SessionContext_1.saveSession)(response.data);
            isAlreadyFetchingAccessToken = false;
            onAccessTokenFetched(newToken);
            return Promise.resolve(newToken);
        }
        return Promise.resolve();
    }
    catch (err) {
        isAlreadyFetchingAccessToken = false;
        return Promise.reject(err);
    }
};
async function refreshTokenAndReattemptRequest(error) {
    try {
        const { response: errorResponse } = error;
        const retryOriginalRequest = new Promise(resolve => {
            addSubscriber(accessToken => {
                errorResponse.config.headers.Authorization = `Bearer ${accessToken}`;
                resolve((0, axios_1.default)(errorResponse.config));
            });
        });
        if (!isAlreadyFetchingAccessToken) {
            isAlreadyFetchingAccessToken = true;
            const response = await (0, axios_1.default)({
                method: 'post',
                url: '/api/v2/token'
            });
            if (!response.data) {
                return Promise.reject(error);
            }
            const newToken = response.data.token;
            (0, SessionContext_1.saveSession)(response.data);
            isAlreadyFetchingAccessToken = false;
            onAccessTokenFetched(newToken);
        }
        return retryOriginalRequest;
    }
    catch (error) {
        isAlreadyFetchingAccessToken = false;
        if (error.response && error.response.status === 401) {
            (0, SessionContext_1.clearSession)();
            // history.push('/')
        }
        return Promise.reject(error);
    }
}
function onAccessTokenFetched(accessToken) {
    subscribers.forEach(callback => callback(accessToken));
    subscribers = [];
}
function addSubscriber(callback) {
    subscribers.push(callback);
}
exports.default = customAxios;
