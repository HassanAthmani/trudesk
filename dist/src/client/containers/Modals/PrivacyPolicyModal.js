"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
const react_markdown_1 = __importDefault(require("react-markdown"));
const remark_gfm_1 = __importDefault(require("remark-gfm"));
const rehype_raw_1 = __importDefault(require("rehype-raw"));
const BaseModal_1 = __importDefault(require("containers/Modals/BaseModal"));
const logger_1 = __importDefault(require("../../logger"));
const axios_1 = __importDefault(require("axios"));
let PrivacyPolicyModal = class PrivacyPolicyModal extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.privacyPolicy = '';
        (0, mobx_1.makeObservable)(this);
    }
    componentDidMount() {
        axios_1.default
            .get('/api/v1/privacypolicy')
            .then(res => {
            this.privacyPolicy = res.data ? res.data.privacyPolicy : '';
        })
            .catch(err => {
            logger_1.default.error(err);
        });
    }
    render() {
        return (<BaseModal_1.default large={true} options={{}}>
        <div className={'uk-overflow-container'}>
          <react_markdown_1.default remarkPlugins={[remark_gfm_1.default]} rehypePlugins={[rehype_raw_1.default]}>
            {this.privacyPolicy.toString().replace(/\\n/gi, '\n')}
          </react_markdown_1.default>
        </div>
      </BaseModal_1.default>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], PrivacyPolicyModal.prototype, "privacyPolicy", void 0);
PrivacyPolicyModal = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], PrivacyPolicyModal);
PrivacyPolicyModal.propTypes = {};
exports.default = PrivacyPolicyModal;
