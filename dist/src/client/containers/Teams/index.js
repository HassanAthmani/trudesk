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
 *  Updated:    3/14/19 12:14 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const teams_1 = require("actions/teams");
const common_1 = require("actions/common");
const PageTitle_1 = __importDefault(require("components/PageTitle"));
const PageContent_1 = __importDefault(require("components/PageContent"));
const helpers_1 = __importDefault(require("lib/helpers"));
const Avatar_1 = __importDefault(require("components/Avatar/Avatar"));
const Button_1 = __importDefault(require("components/Button"));
const uikit_1 = __importDefault(require("uikit"));
const Table_1 = __importDefault(require("components/Table"));
const TableRow_1 = __importDefault(require("components/Table/TableRow"));
const TableCell_1 = __importDefault(require("components/Table/TableCell"));
const TableHeader_1 = __importDefault(require("components/Table/TableHeader"));
const ButtonGroup_1 = __importDefault(require("components/ButtonGroup"));
class TeamsContainer extends react_1.default.Component {
    constructor(props) {
        super(props);
    }
    componentDidMount() {
        this.props.fetchTeams({ page: 0, limit: 1000 });
    }
    componentDidUpdate() {
        helpers_1.default.resizeFullHeight();
    }
    componentWillUnmount() {
        this.props.unloadTeams();
    }
    onCreateTeamClick(e) {
        e.preventDefault();
        this.props.showModal('CREATE_TEAM');
    }
    onEditTeamClick(team) {
        if (team.members) {
            team.members = team.members.map(m => {
                return m._id;
            });
        }
        else {
            team.members = [];
        }
        this.props.showModal('EDIT_TEAM', { team });
    }
    onDeleteTeamClick(_id) {
        uikit_1.default.modal.confirm(`<h2>Are you sure?</h2>
        <p style="font-size: 15px;">
            <span class="uk-text-danger" style="font-size: 15px;">This is a permanent action.</span> 
        </p>
        <p style="font-size: 12px;">
            Agents may lose access to resources once this team is deleted.
        </p>
        `, () => {
            this.props.deleteTeam({ _id });
        }, {
            labels: { Ok: 'Yes', Cancel: 'No' },
            confirmButtonClass: 'md-btn-danger'
        });
    }
    render() {
        const tableItems = this.props.teamsState.teams.map(team => {
            return (<TableRow_1.default key={team.get('_id')} className={'vam nbb'}>
          <TableCell_1.default style={{ fontWeight: 500, padding: '18px 15px' }}>{team.get('name')}</TableCell_1.default>
          <TableCell_1.default style={{ padding: '13px 8px 8px 8px' }}>
            {team.get('members') &&
                    team.get('members').size > 0 &&
                    team
                        .get('members')
                        .filter(user => {
                        return !user.get('deleted');
                    })
                        .map(user => {
                        const profilePic = user.get('image') || 'defaultProfile.jpg';
                        return (<div key={user.get('_id')} className={'uk-float-left uk-position-relative mb-10'} data-uk-tooltip={'{pos: "bottom"}'} title={user.get('fullname')}>
                      <Avatar_1.default image={profilePic} userId={user.get('_id')} size={25} style={{ marginRight: 5 }}/>
                    </div>);
                    })}
          </TableCell_1.default>
          <TableCell_1.default style={{ textAlign: 'right', paddingRight: 15 }}>
            <ButtonGroup_1.default>
              {helpers_1.default.canUser('teams:update', true) && (<Button_1.default text={'Edit'} small={true} waves={true} onClick={() => this.onEditTeamClick(team.toJS())}/>)}
              {helpers_1.default.canUser('teams:delete', true) && (<Button_1.default text={'Delete'} style={'danger'} small={true} waves={true} onClick={() => this.onDeleteTeamClick(team.get('_id'))}/>)}
            </ButtonGroup_1.default>
          </TableCell_1.default>
        </TableRow_1.default>);
        });
        return (<div>
        <PageTitle_1.default title={'Teams'} shadow={true} rightComponent={<div className={'uk-grid uk-grid-collapse'}>
              <div className={'uk-width-1-1 mt-15 uk-text-right'}>
                <Button_1.default text={'Create'} flat={false} small={true} waves={false} extraClass={'hover-accent'} onClick={e => this.onCreateTeamClick(e)}/>
              </div>
            </div>}/>
        <PageContent_1.default id={'teams-page-content'} padding={0} paddingBottom={0}>
          <Table_1.default headers={[
                <TableHeader_1.default key={0} width={'25%'} height={40} text={'Name'} padding={'8px 8px 8px 15px'}/>,
                <TableHeader_1.default key={1} width={'50%'} text={'Team Members'}/>,
                <TableHeader_1.default key={2} width={130} text={'Team Actions'}/>
            ]}>
            {this.props.teamsState.teams.size < 1 && (<TableRow_1.default>
                <TableCell_1.default colSpan={3}>
                  <h5 style={{ paddingLeft: 8 }}>No Teams</h5>
                </TableCell_1.default>
              </TableRow_1.default>)}
            {tableItems}
          </Table_1.default>
        </PageContent_1.default>
      </div>);
    }
}
TeamsContainer.propTypes = {
    teamsState: prop_types_1.default.object.isRequired,
    fetchTeams: prop_types_1.default.func.isRequired,
    unloadTeams: prop_types_1.default.func.isRequired,
    deleteTeam: prop_types_1.default.func.isRequired,
    showModal: prop_types_1.default.func.isRequired
};
const mapStateToProps = state => ({
    teamsState: state.teamsState
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { fetchTeams: teams_1.fetchTeams, unloadTeams: teams_1.unloadTeams, deleteTeam: teams_1.deleteTeam, showModal: common_1.showModal })(TeamsContainer);
