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
const clsx_1 = __importDefault(require("clsx"));
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
let TruAccordion = class TruAccordion extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.expanded = false;
        this.expandedContentShown = false;
        this.onHeaderClick = e => {
            e.preventDefault();
            if (this.expanded === false)
                this.expandedContentShown = true;
            setTimeout(() => {
                this.expanded = !this.expanded;
            }, 10);
            setTimeout(() => {
                this.expandedContentShown = this.expanded;
            }, 300);
            if (this.props.onExpandedChange)
                this.props.onExpandedChange(this.expanded);
        };
        (0, mobx_1.makeObservable)(this);
    }
    componentDidMount() {
        this.expanded = this.props.startExpanded;
        this.expandedContentShown = this.props.startExpanded;
    }
    render() {
        const { headerContent, content, contentPadding } = this.props;
        const contentStyle = {};
        if (typeof contentPadding !== 'undefined')
            contentStyle.padding = contentPadding;
        return (<div className={(0, clsx_1.default)('truaccordion-wrapper', this.expanded && ' expanded')}>
        <div className={'truaccordion-header'} role={'button'} onClick={e => this.onHeaderClick(e)}>
          <div className={'truaccordion-header-content'}>
            <h4>{headerContent}</h4>
            <div className={'arrow'}>
              <span>
                <i className={'material-icons'}>chevron_right</i>
              </span>
            </div>
          </div>
        </div>
        {this.expandedContentShown && (<div className={'truaccordion-content'}>
            <div className={'truaccordion-content-inner'} style={contentStyle}>
              {content}
            </div>
          </div>)}
      </div>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], TruAccordion.prototype, "expanded", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], TruAccordion.prototype, "expandedContentShown", void 0);
TruAccordion = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], TruAccordion);
TruAccordion.propTypes = {
    startExpanded: prop_types_1.default.bool,
    onExpandedChange: prop_types_1.default.func,
    contentPadding: prop_types_1.default.number,
    headerContent: prop_types_1.default.string.isRequired,
    content: prop_types_1.default.node.isRequired
};
TruAccordion.defaultProps = {
    startExpanded: false
};
exports.default = TruAccordion;
