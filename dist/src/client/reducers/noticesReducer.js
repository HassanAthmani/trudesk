"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const immutable_1 = require("immutable");
const redux_actions_1 = require("redux-actions");
const types_1 = require("actions/types");
const initialState = {
    notices: (0, immutable_1.List)([]),
    loading: false
};
const reducer = (0, redux_actions_1.handleActions)({
    [types_1.FETCH_NOTICES.PENDING]: (state, action) => {
        return {
            ...state,
            loading: true
        };
    },
    [types_1.FETCH_NOTICES.SUCCESS]: (state, action) => {
        return {
            ...state,
            notices: (0, immutable_1.fromJS)(action.response.notices || []),
            loading: false
        };
    },
    [types_1.CREATE_NOTICE.SUCCESS]: (state, action) => {
        const notice = action.response.notice;
        return {
            ...state,
            notices: state.notices.push((0, immutable_1.fromJS)(notice))
        };
    },
    [types_1.UPDATE_NOTICE.SUCCESS]: (state, action) => {
        const notice = action.response.notice;
        const idx = state.notices.findIndex(n => {
            return n.get('_id') === notice._id;
        });
        return {
            ...state,
            notices: state.notices.set(idx, (0, immutable_1.fromJS)(notice))
        };
    },
    [types_1.DELETE_NOTICE.SUCCESS]: (state, action) => {
        const idx = state.notices.findIndex(n => {
            return n.get('_id') === action.payload._id;
        });
        return {
            ...state,
            notices: state.notices.delete(idx)
        };
    },
    [types_1.UNLOAD_NOTICES.SUCCESS]: state => {
        return {
            ...state,
            notices: state.notices.clear(),
            loading: false
        };
    }
}, initialState);
exports.default = reducer;
