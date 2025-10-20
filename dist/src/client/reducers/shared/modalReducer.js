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
 *  Updated:    2/4/19 12:40 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const redux_actions_1 = require("redux-actions");
const types_1 = require("actions/types");
const uikit_1 = __importDefault(require("uikit"));
const initialState = {
    modalType: null,
    modalProps: {}
};
const ModalReducer = (0, redux_actions_1.handleActions)({
    [types_1.SHOW_MODAL]: (state, action) => ({
        modalType: action.payload.modalType,
        modalProps: action.payload.modalProps
    }),
    [types_1.HIDE_MODAL]: (state, action) => {
        const modal = document.getElementById('uk-modal');
        if (modal) {
            const modalTag = modal.getAttribute('data-modal-tag');
            if (modalTag === action.payload)
                uikit_1.default.modal(modal).hide();
            else if (!modalTag)
                uikit_1.default.modal(modal).hide();
        }
        return state;
    },
    [types_1.CLEAR_MODAL]: () => ({
        ...initialState
    })
}, initialState);
exports.default = ModalReducer;
