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
const react_router_dom_1 = require("react-router-dom");
const mobx_react_1 = require("mobx-react");
const mobx_1 = require("mobx");
const dashboard_1 = require("actions/dashboard");
const Grid_1 = __importDefault(require("components/Grid"));
const GridItem_1 = __importDefault(require("components/Grid/GridItem"));
const PageTitle_1 = __importDefault(require("components/PageTitle"));
const PageContent_1 = __importDefault(require("components/PageContent"));
const TruCard_1 = __importDefault(require("components/TruCard"));
const SingleSelect_1 = __importDefault(require("components/SingleSelect"));
const CountUp_1 = __importDefault(require("components/CountUp"));
const peity_bar_1 = __importDefault(require("components/Peity/peity-bar"));
const peity_pie_1 = __importDefault(require("components/Peity/peity-pie"));
const peity_line_1 = __importDefault(require("components/Peity/peity-line"));
const MGraph_1 = __importDefault(require("components/MGraph"));
const d3pie_1 = __importDefault(require("components/D3/d3pie"));
const moment_timezone_1 = __importDefault(require("moment-timezone"));
const helpers_1 = __importDefault(require("lib/helpers"));
const react_helmet_async_1 = require("react-helmet-async");
const TitleContext_1 = __importDefault(require("app/TitleContext"));
let DashboardContainer = class DashboardContainer extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.timespan = 30;
        this.onTimespanChange = e => {
            e.preventDefault();
            this.timespan = e.target.value;
            this.props.fetchDashboardData({ timespan: e.target.value });
            this.props.fetchDashboardTopGroups({ timespan: e.target.value });
            this.props.fetchDashboardTopTags({ timespan: e.target.value });
        };
    }
    componentDidMount() {
        helpers_1.default.UI.setupPeity();
        this.props.fetchDashboardData({ timespan: this.timespan });
        this.props.fetchDashboardTopGroups({ timespan: this.timespan });
        this.props.fetchDashboardTopTags({ timespan: this.timespan });
        this.props.fetchDashboardOverdueTickets();
    }
    render() {
        const closedPercent = this.props.dashboardState.closedCount
            ? Math.round((this.props.dashboardState.closedCount / this.props.dashboardState.ticketCount) * 100).toString()
            : '0';
        return (<div>
        <TitleContext_1.default.Consumer>
          {({ title }) => (<react_helmet_async_1.Helmet>
              <title>{title} Dashboard</title>
            </react_helmet_async_1.Helmet>)}
        </TitleContext_1.default.Consumer>
        <PageTitle_1.default title={'Dashboard'} rightComponent={<div>
              <div className={'uk-float-right'} style={{ minWidth: 250 }}>
                <div style={{ marginTop: 8 }}>
                  <SingleSelect_1.default items={[
                    { text: 'Last 30 Days', value: '30' },
                    { text: 'Last 60 Days', value: '60' },
                    { text: 'Last 90 Days', value: '90' },
                    { text: 'Last 180 Days', value: '180' },
                    { text: 'Last 365 Days', value: '365' }
                ]} defaultValue={'30'} onSelectChange={e => this.onTimespanChange(e)}/>
                </div>
              </div>
              {/*<div className={'uk-float-right uk-text-muted uk-text-small'} style={{ margin: '23px 25px 0 0' }}>*/}
              {/*  <strong>Last Updated: </strong>*/}
              {/*  <span>{lastUpdatedFormatted}</span>*/}
              {/*</div>*/}
            </div>}/>
        <PageContent_1.default>
          <Grid_1.default>
            <GridItem_1.default width={'1-3'}>
              <TruCard_1.default content={<div>
                    <div className='right uk-margin-top uk-margin-small-right'>
                      <peity_bar_1.default values={'5,3,9,6,5,9,7'}/>
                    </div>
                    <span className='uk-text-muted uk-text-small'>
                      Total Tickets (last {this.timespan.toString()}d)
                    </span>

                    <h2 className='uk-margin-remove'>
                      <CountUp_1.default startNumber={0} endNumber={this.props.dashboardState.ticketCount || 0}/>
                    </h2>
                  </div>}/>
            </GridItem_1.default>
            <GridItem_1.default width={'1-3'}>
              <TruCard_1.default content={<div>
                    <div className='right uk-margin-top uk-margin-small-right'>
                      <peity_pie_1.default type={'donut'} value={(closedPercent !== 'NaN' ? closedPercent : '0') + '/100'}/>
                    </div>
                    <span className='uk-text-muted uk-text-small'>Tickets Completed</span>

                    <h2 className='uk-margin-remove'>
                      <span>{closedPercent !== 'NaN' ? closedPercent : '0'}</span>%
                    </h2>
                  </div>}/>
            </GridItem_1.default>
            <GridItem_1.default width={'1-3'}>
              <TruCard_1.default content={<div>
                    <div className='right uk-margin-top uk-margin-small-right'>
                      <peity_line_1.default values={'5,3,9,6,5,9,7,3,5,2'}/>
                    </div>
                    <span className='uk-text-muted uk-text-small'>Avg Response Time</span>

                    <h2 className='uk-margin-remove'>
                      <CountUp_1.default endNumber={this.props.dashboardState.ticketAvg || 0} extraText={'hours'}/>
                    </h2>
                  </div>}/>
            </GridItem_1.default>
            <GridItem_1.default width={'1-1'} extraClass={'uk-margin-medium-top'}>
              <TruCard_1.default header={<div className='uk-text-left'>
                    <h6 style={{ padding: 15, margin: 0, fontSize: '14px' }}>Ticket Breakdown</h6>
                  </div>} fullSize={true} hover={false} extraContentClass={'nopadding'} loaderActive={this.props.dashboardState.loading} content={<div className='mGraph mGraph-panel' style={{ minHeight: 250, position: 'relative' }}>
                    <MGraph_1.default height={250} x_accessor={'date'} y_accessor={'value'} data={this.props.dashboardState.ticketBreakdownData?.toJS() || []}/>
                  </div>}/>
            </GridItem_1.default>
            <GridItem_1.default width={'1-2'} extraClass={'uk-margin-medium-top'}>
              <TruCard_1.default loaderActive={this.props.dashboardState.loadingTopGroups} animateLoader={true} style={{ minHeight: 256 }} header={<div className='uk-text-left'>
                    <h6 style={{ padding: 15, margin: 0, fontSize: '14px' }}>Top 5 Groups</h6>
                  </div>} content={<div>
                    <d3pie_1.default data={this.props.dashboardState.topGroups.toJS()}/>
                  </div>}/>
            </GridItem_1.default>
            <GridItem_1.default width={'1-2'} extraClass={'uk-margin-medium-top'}>
              <TruCard_1.default loaderActive={this.props.dashboardState.loadingTopTags} animateLoader={true} animateDelay={800} style={{ minHeight: 256 }} header={<div className='uk-text-left'>
                    <h6 style={{ padding: 15, margin: 0, fontSize: '14px' }}>Top 10 Tags</h6>
                  </div>} content={<div>
                    <d3pie_1.default type={'donut'} data={this.props.dashboardState.topTags.toJS()} emptyLabel={'No Data Available'}/>
                  </div>}/>
            </GridItem_1.default>
            <GridItem_1.default width={'1-2'} extraClass={'uk-margin-medium-top'}>
              <TruCard_1.default style={{ minHeight: 250 }} header={<div className='uk-text-left'>
                    <h6 style={{ padding: 15, margin: 0, fontSize: '14px' }}>Overdue Tickets</h6>
                  </div>} content={<div className='uk-overflow-container'>
                    <table className='uk-table'>
                      <thead>
                        <tr>
                          <th className='uk-text-nowrap'>Ticket</th>
                          <th className='uk-text-nowrap'>Status</th>
                          <th className='uk-text-nowrap'>Subject</th>
                          <th className='uk-text-nowrap uk-text-right'>Last Updated</th>
                        </tr>
                      </thead>
                      <tbody>
                        {this.props.dashboardState.overdueTickets.map(ticket => {
                    return (<tr key={ticket.get('_id')} className={'uk-table-middle'}>
                              <td className={'uk-width-1-10 uk-text-nowrap'}>
                                <a href={`/tickets/${ticket.get('uid')}`}>T#{ticket.get('uid')}</a>
                              </td>
                              <td className={'uk-width-1-10 uk-text-nowrap'}>
                                <span className={'uk-badge ticket-status-open uk-width-1-1 ml-0'}>Open</span>
                              </td>
                              <td className={'uk-width-6-10'}>{ticket.get('subject')}</td>
                              <td className={'uk-width-2-10 uk-text-right uk-text-muted uk-text-small'}>
                                {moment_timezone_1.default
                            .utc(ticket.get('updated'))
                            .tz(helpers_1.default.getTimezone())
                            .format(helpers_1.default.getShortDateFormat())}
                              </td>
                            </tr>);
                })}
                      </tbody>
                    </table>
                  </div>}/>
            </GridItem_1.default>
            <GridItem_1.default width={'1-2'} extraClass={'uk-margin-medium-top'}>
              <TruCard_1.default header={<div className='uk-text-left'>
                    <h6 style={{ padding: 15, margin: 0, fontSize: '14px' }}>Quick Stats (Last 365 Days)</h6>
                  </div>} content={<div className='uk-overflow-container'>
                    <table className='uk-table'>
                      <thead>
                        <tr>
                          <th className='uk-text-nowrap'>Stat</th>
                          <th className='uk-text-nowrap uk-text-right'>Value</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className='uk-table-middle'>
                          <td className='uk-width-6-10 uk-text-nowrap uk-text-muted uk-text-small'>
                            Most tickets by...
                          </td>
                          <td id='mostRequester' className='uk-width-4-10 uk-text-right  uk-text-small'>
                            {this.props.dashboardState.mostRequester
                    ? `${this.props.dashboardState.mostRequester.get('name')} (${this.props.dashboardState.mostRequester.get('value')})`
                    : '--'}
                          </td>
                        </tr>

                        <tr className='uk-table-middle'>
                          <td className='uk-width-6-10 uk-text-nowrap uk-text-muted uk-text-small'>
                            Most comments by....
                          </td>
                          <td id='mostCommenter' className='uk-width-4-10 uk-text-right  uk-text-small'>
                            {this.props.dashboardState.mostCommenter
                    ? `${this.props.dashboardState.mostCommenter.get('name')} (${this.props.dashboardState.mostCommenter.get('value')})`
                    : '--'}
                          </td>
                        </tr>

                        <tr className='uk-table-middle'>
                          <td className='uk-width-6-10 uk-text-nowrap uk-text-muted uk-text-small'>
                            Most assigned support user....
                          </td>
                          <td id='mostAssignee' className='uk-width-4-10 uk-text-right  uk-text-small'>
                            {this.props.dashboardState.mostAssignee
                    ? `${this.props.dashboardState.mostAssignee.get('name')} (${this.props.dashboardState.mostAssignee.get('value')})`
                    : '--'}
                          </td>
                        </tr>

                        <tr className='uk-table-middle'>
                          <td className='uk-width-6-10 uk-text-nowrap uk-text-muted uk-text-small'>
                            Most active ticket...
                          </td>
                          <td className='uk-width-4-10 uk-text-right  uk-text-small'>
                            <react_router_dom_1.Link id='mostActiveTicket' to={`/tickets/${this.props.dashboardState.mostActiveTicket?.get('uid')}`}>
                              {this.props.dashboardState.mostActiveTicket
                    ? `T#${this.props.dashboardState.mostActiveTicket.get('uid')}`
                    : '--'}
                            </react_router_dom_1.Link>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>}/>
            </GridItem_1.default>
          </Grid_1.default>
        </PageContent_1.default>
      </div>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], DashboardContainer.prototype, "timespan", void 0);
DashboardContainer = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], DashboardContainer);
DashboardContainer.propTypes = {
    fetchDashboardData: prop_types_1.default.func.isRequired,
    fetchDashboardTopGroups: prop_types_1.default.func.isRequired,
    fetchDashboardTopTags: prop_types_1.default.func.isRequired,
    fetchDashboardOverdueTickets: prop_types_1.default.func.isRequired,
    dashboardState: prop_types_1.default.object.isRequired
};
const mapStateToProps = state => ({
    dashboardState: state.dashboardState
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, {
    fetchDashboardData: dashboard_1.fetchDashboardData,
    fetchDashboardTopGroups: dashboard_1.fetchDashboardTopGroups,
    fetchDashboardTopTags: dashboard_1.fetchDashboardTopTags,
    fetchDashboardOverdueTickets: dashboard_1.fetchDashboardOverdueTickets
})(DashboardContainer);
