"use strict";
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
const react_1 = __importStar(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_router_dom_1 = require("react-router-dom");
const SessionContext_1 = require("app/SessionContext");
const axios_1 = __importDefault(require("api/axios"));
const SpinLoader_1 = __importDefault(require("components/SpinLoader"));
const api_logout = async () => {
    return new Promise((resolve, reject) => {
        ;
        (async () => {
            try {
                const res = await axios_1.default.get('/api/v2/logout');
                return resolve(res);
            }
            catch (e) {
                return reject(e);
            }
        })();
    });
};
const Logout = ({ setSession }) => {
    const navigate = (0, react_router_dom_1.useNavigate)();
    (0, react_1.useEffect)(() => {
        setSession((0, SessionContext_1.clearSession)());
        api_logout()
            .then(() => {
            setTimeout(() => {
                navigate('/');
            }, 1000);
        })
            .catch(() => {
            navigate('/');
        });
    }, []);
    return <SpinLoader_1.default active={true} fullScreen={true}/>;
};
Logout.propTypes = {
    setSession: prop_types_1.default.func.isRequired
};
exports.default = Logout;
