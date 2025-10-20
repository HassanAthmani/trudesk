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
let ViewChangelogModal = class ViewChangelogModal extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.content = '';
        (0, mobx_1.makeObservable)(this);
    }
    componentDidMount() {
        this.content = this.props.content;
    }
    render() {
        return (<BaseModal_1.default large={true} options={{}}>
        <div className={'uk-overflow-container'}>
          <react_markdown_1.default remarkPlugins={[remark_gfm_1.default]} rehypePlugins={[rehype_raw_1.default]}>
            {this.content?.toString().replace(/\\n/gi, '\n')}
          </react_markdown_1.default>

          <div style={{ marginTop: 25 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'right' }}>
              <a href={this.props.link} className={'md-btn md-btn-accent'} target={'_blank'} rel={'noreferrer noopener'}>
                View on Github
              </a>
              <a href='#' className={'md-btn md-btn-flat md-btn-flat-primary uk-modal-close'}>
                Close
              </a>
            </div>
          </div>
        </div>
      </BaseModal_1.default>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ViewChangelogModal.prototype, "content", void 0);
ViewChangelogModal = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], ViewChangelogModal);
ViewChangelogModal.propTypes = {
    content: prop_types_1.default.string.isRequired,
    link: prop_types_1.default.string.isRequired
};
exports.default = ViewChangelogModal;
