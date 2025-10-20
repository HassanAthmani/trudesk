"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.roleOrder = exports.roles = exports.getRoles = exports.setRoles = void 0;
const react_1 = require("react");
const SessionContext_1 = require("./SessionContext");
const axios_1 = __importDefault(require("api/axios"));
const app_1 = require("app");
const memory = { roles: null, roleOrder: null };
const setRoles = (roles, roleOrder) => {
    app_1.store.dispatch({ type: 'FETCH_ROLES_SUCCESS', response: { roles, roleOrder } });
    memory.roles = roles;
    memory.roleOrder = roleOrder;
    return memory;
};
exports.setRoles = setRoles;
const getRoles = async () => {
    try {
        if (!memory.roles || !memory.roleOrder) {
            const { user } = (0, SessionContext_1.getSession)();
            if (!user)
                return;
            const data = await axios_1.default.get('/api/v2/roles').then(res => res.data);
            if (data.roles && data.roleOrder)
                (0, exports.setRoles)(data.roles, data.roleOrder);
        }
        return memory;
    }
    catch (e) {
        console.log(e);
        return memory;
    }
};
exports.getRoles = getRoles;
exports.roles = memory.roles;
exports.roleOrder = memory.roleOrder;
const RolesContext = (0, react_1.createContext)({
    roles: memory.roles,
    roleOrder: memory.roleOrder,
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    setRoles: () => { }
});
exports.default = RolesContext;
