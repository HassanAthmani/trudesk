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
const react_redux_1 = require("react-redux");
const groups_1 = require("actions/groups");
const accounts_1 = require("actions/accounts");
const reports_1 = require("actions/reports");
const TruCard_1 = __importDefault(require("components/TruCard"));
const Grid_1 = __importDefault(require("components/Grid"));
const GridItem_1 = __importDefault(require("components/Grid/GridItem"));
const DatePicker_1 = __importDefault(require("components/DatePicker"));
const SingleSelect_1 = __importDefault(require("components/SingleSelect"));
const Button_1 = __importDefault(require("components/Button"));
const SpinLoader_1 = __importDefault(require("components/SpinLoader"));
const moment_timezone_1 = __importDefault(require("moment-timezone"));
const helpers_1 = __importDefault(require("lib/helpers"));
const ReportTicketsByAssignee = () => {
    const groupsState = (0, react_redux_1.useSelector)(state => state.groupsState);
    const accountsState = (0, react_redux_1.useSelector)(state => state.accountsState);
    const dispatch = (0, react_redux_1.useDispatch)();
    const [groups, setGroups] = (0, react_1.useState)([]);
    const [agents, setAgents] = (0, react_1.useState)([]);
    const [isLoading, setIsLoading] = (0, react_1.useState)(false);
    const [startDate, setStartDate] = (0, react_1.useState)('');
    const [endDate, setEndDate] = (0, react_1.useState)('');
    const [selectedGroups, setSelectedGroups] = (0, react_1.useState)([]);
    const [selectedAssignee, setSelectedAssignee] = (0, react_1.useState)([]);
    (0, react_1.useEffect)(() => {
        helpers_1.default.UI.inputs();
        helpers_1.default.formvalidator();
        dispatch((0, groups_1.fetchGroups)());
        dispatch((0, accounts_1.fetchAccounts)({ type: 'agents' }));
        setStartDate((0, moment_timezone_1.default)()
            .utc(true)
            .subtract(30, 'days')
            .format(helpers_1.default.getShortDateFormat()));
        setEndDate((0, moment_timezone_1.default)()
            .utc(true)
            .format(helpers_1.default.getShortDateFormat()));
        return () => {
            dispatch((0, groups_1.unloadGroups)());
            dispatch((0, accounts_1.unloadAccounts)());
        };
    }, []);
    (0, react_1.useEffect)(() => {
        helpers_1.default.UI.reRenderInputs();
    }, [startDate, endDate]);
    (0, react_1.useEffect)(() => {
        const g = groupsState.groups.map(group => ({ text: group.get('name'), value: group.get('_id') })).toArray();
        g.push({ text: 'All', value: 'all' });
        setGroups(g);
    }, [groupsState]);
    (0, react_1.useEffect)(() => {
        const a = accountsState.accounts
            .map(account => ({ text: account.get('fullname'), value: account.get('_id') }))
            .toArray();
        setAgents(a);
    }, [accountsState]);
    const onFormSubmit = e => {
        e.preventDefault();
        if (isLoading)
            return;
        setIsLoading(true);
        dispatch((0, reports_1.generateReport)({
            type: 'tickets_by_assignee',
            filename: `report_tickets_by_assignee__${(0, moment_timezone_1.default)(startDate).format('MMDDYYYY')}`,
            startDate,
            endDate,
            groups: selectedGroups,
            assignee: selectedAssignee
        })).then(() => {
            setIsLoading(false);
        });
    };
    return (<div>
      <TruCard_1.default hover={false} header={<div style={{ padding: '10px 15px' }}>
            <h4 style={{ width: '100%', textAlign: 'left', fontSize: '14px', margin: 0 }}>Tickets by Assignee</h4>
          </div>} extraContentClass={'nopadding'} content={<div>
            <SpinLoader_1.default active={isLoading}/>
            <p className='padding-15 nomargin uk-text-muted'>
              Please select the start and end dates and which groups to include in the report.
            </p>
            <hr className='uk-margin-large-bottom' style={{ marginTop: 0 }}/>
            <div className={'padding-15'}>
              <form onSubmit={e => onFormSubmit(e)}>
                <Grid_1.default>
                  <GridItem_1.default width={'1-2'}>
                    <label htmlFor='filterDate_Start' className={'uk-form-label nopadding nomargin'}>
                      Start Date
                    </label>
                    <DatePicker_1.default name={'filterDate_start'} format={helpers_1.default.getShortDateFormat()} onChange={e => {
                setStartDate(e.target.value);
            }} value={startDate}/>
                  </GridItem_1.default>
                  <GridItem_1.default width={'1-2'}>
                    <label htmlFor='filterDate_End' className={'uk-form-label nopadding nomargin'}>
                      End Date
                    </label>
                    <DatePicker_1.default name={'filterDate_End'} format={helpers_1.default.getShortDateFormat()} onChange={e => {
                setEndDate(e.target.value);
            }} value={endDate}/>
                  </GridItem_1.default>
                  <GridItem_1.default width={'1-1'}>
                    <div className='uk-margin-medium-top uk-margin-medium-bottom'>
                      <label htmlFor='groups' className={'uk-form-label'}>
                        Groups
                      </label>
                      <SingleSelect_1.default multiple={true} items={groups} value={selectedGroups} onSelectChange={(e, value) => {
                setSelectedGroups(value);
            }}/>
                    </div>
                  </GridItem_1.default>
                  <GridItem_1.default width={'1-1'}>
                    <div className='uk-margin-medium-top uk-margin-medium-bottom'>
                      <label htmlFor='priorities'>Assignee</label>
                      <SingleSelect_1.default multiple={true} items={agents} value={selectedAssignee} onSelectChange={(e, value) => {
                setSelectedAssignee(value);
            }}/>
                    </div>
                  </GridItem_1.default>
                  <GridItem_1.default width={'1-1'}>
                    <div>
                      <Button_1.default disabled={isLoading} text={'Generate'} type={'submit'} style={'primary'} waves={true} small={true}/>
                    </div>
                  </GridItem_1.default>
                </Grid_1.default>
              </form>
            </div>
          </div>}/>
    </div>);
};
exports.default = ReportTicketsByAssignee;
