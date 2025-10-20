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
const react_redux_1 = require("react-redux");
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
const PageTitle_1 = __importDefault(require("components/PageTitle"));
const TruCard_1 = __importDefault(require("components/TruCard"));
const Grid_1 = __importDefault(require("components/Grid"));
const GridItem_1 = __importDefault(require("components/Grid/GridItem"));
const ticketsByGroups_1 = __importDefault(require("containers/Reports/subreports/ticketsByGroups"));
const ticketsByPriorities_1 = __importDefault(require("containers/Reports/subreports/ticketsByPriorities"));
const ticketsByStatus_1 = __importDefault(require("containers/Reports/subreports/ticketsByStatus"));
const ticketsByTags_1 = __importDefault(require("containers/Reports/subreports/ticketsByTags"));
const ticketsByTypes_1 = __importDefault(require("containers/Reports/subreports/ticketsByTypes"));
const ticketsByAssignee_1 = __importDefault(require("containers/Reports/subreports/ticketsByAssignee"));
const helpers_1 = __importDefault(require("lib/helpers"));
let ReportsContainer = class ReportsContainer extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.selectedReport = '';
        (0, mobx_1.makeObservable)(this);
    }
    componentDidMount() {
        helpers_1.default.resizeFullHeight();
    }
    componentDidUpdate(prevProps, prevState, snapshot) {
        helpers_1.default.resizeFullHeight();
    }
    onSelectReportClicked(e, type) {
        e.preventDefault();
        this.selectedReport = type;
    }
    render() {
        return (<>
        <PageTitle_1.default title={'Generate Report'}/>
        <Grid_1.default>
          <GridItem_1.default width={'1-4'} extraClass={'full-height'}>
            <TruCard_1.default fullSize={true} hover={false} extraContentClass={'nopadding'} content={<div>
                  <h6 style={{ padding: '15px 30px', margin: 0, fontSize: '14px' }}>Select Report</h6>
                  <hr className={'nomargin'}/>
                  <div style={{ padding: '15px 30px' }}>
                    <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                      <li style={{ marginBottom: 5 }}>
                        <a href='#' className={'no-ajaxy'} onClick={e => this.onSelectReportClicked(e, 'tickets_by_groups')}>
                          Tickets by Groups
                        </a>
                      </li>
                      <li>
                        <a href='#' className={'no-ajaxy'} onClick={e => this.onSelectReportClicked(e, 'tickets_by_priorities')}>
                          Tickets by Priorities
                        </a>
                      </li>
                      <li>
                        <a href='#' className={'no-ajaxy'} onClick={e => this.onSelectReportClicked(e, 'tickets_by_status')}>
                          Tickets by Status
                        </a>
                      </li>
                      <li>
                        <a href='#' className={'no-ajaxy'} onClick={e => this.onSelectReportClicked(e, 'tickets_by_tags')}>
                          Tickets by Tags
                        </a>
                      </li>
                      <li>
                        <a href='#' className={'no-ajaxy'} onClick={e => this.onSelectReportClicked(e, 'tickets_by_types')}>
                          Tickets by Types
                        </a>
                      </li>
                      <li>
                        <a href='#' className={'no-ajaxy'} onClick={e => this.onSelectReportClicked(e, 'tickets_by_assignee')}>
                          Tickets by Assignee
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>}/>
          </GridItem_1.default>
          <GridItem_1.default width={'3-4'} extraClass={'nopadding'}>
            <div style={{ padding: '15px 25px' }}>
              <div>
                {!this.selectedReport && (<h3 className={'uk-text-muted'} style={{ fontWeight: 300, opacity: 0.7 }}>
                    Please select a report type
                  </h3>)}
                {this.selectedReport === 'tickets_by_groups' && <ticketsByGroups_1.default />}
                {this.selectedReport === 'tickets_by_priorities' && <ticketsByPriorities_1.default />}
                {this.selectedReport === 'tickets_by_status' && <ticketsByStatus_1.default />}
                {this.selectedReport === 'tickets_by_tags' && <ticketsByTags_1.default />}
                {this.selectedReport === 'tickets_by_types' && <ticketsByTypes_1.default />}
                {this.selectedReport === 'tickets_by_assignee' && <ticketsByAssignee_1.default />}
              </div>
            </div>
          </GridItem_1.default>
        </Grid_1.default>
      </>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], ReportsContainer.prototype, "selectedReport", void 0);
ReportsContainer = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], ReportsContainer);
ReportsContainer.propTypes = {};
const mapStateToProps = state => ({});
exports.default = (0, react_redux_1.connect)(mapStateToProps, {})(ReportsContainer);
