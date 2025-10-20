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
 *  Updated:    4/12/19 12:23 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const groups_1 = require("actions/groups");
const common_1 = require("actions/common");
const Avatar_1 = __importDefault(require("components/Avatar/Avatar"));
const PageTitle_1 = __importDefault(require("components/PageTitle"));
const PageContent_1 = __importDefault(require("components/PageContent"));
const Button_1 = __importDefault(require("components/Button"));
const Table_1 = __importDefault(require("components/Table"));
const TableHeader_1 = __importDefault(require("components/Table/TableHeader"));
const TableRow_1 = __importDefault(require("components/Table/TableRow"));
const TableCell_1 = __importDefault(require("components/Table/TableCell"));
const ButtonGroup_1 = __importDefault(require("components/ButtonGroup"));
const uikit_1 = __importDefault(require("uikit"));
const helpers_1 = __importDefault(require("lib/helpers"));
class GroupsContainer extends react_1.default.Component {
    componentDidMount() {
        this.props.fetchGroups({ type: 'all' });
    }
    onCreateGroupClick() {
        this.props.showModal('CREATE_GROUP');
    }
    onEditGroupClick(group) {
        this.props.showModal('EDIT_GROUP', { group });
    }
    onDeleteGroupClick(_id) {
        uikit_1.default.modal.confirm(`<h2>Are you sure?</h2>
        <p style="font-size: 15px;">
            <span class="uk-text-danger" style="font-size: 15px;">This is a permanent action.</span> 
        </p>
        <p style="font-size: 12px;">
            Agents may lose access to resources once this group is deleted.
        </p>
        <span>Groups that are associated with ticket cannot be deleted.</span>
        `, () => {
            this.props.deleteGroup({ _id });
        }, {
            labels: { Ok: 'Yes', Cancel: 'No' },
            confirmButtonClass: 'md-btn-danger'
        });
    }
    render() {
        const { groups } = this.props;
        const tableItems = groups.map(group => {
            return (<TableRow_1.default key={group.get('_id')} className={'vam nbb'}>
          <TableCell_1.default style={{ fontWeight: 500, padding: '18px 15px' }}>{group.get('name')}</TableCell_1.default>
          <TableCell_1.default style={{ padding: '13px 20px 8px 8px' }}>
            {group.get('members') &&
                    group.get('members').size > 0 &&
                    group
                        .get('members')
                        .filter(user => {
                        return !user.get('deleted');
                    })
                        .map(user => {
                        const profilePic = user.get('image') || 'defaultProfile.jpg';
                        return (<div key={user.get('_id')} className={'uk-float-left uk-position-relative mb-10'} data-uk-tooltip={'{pos: "bottom"}'} title={user.get('fullname')}>
                      <Avatar_1.default size={25} style={{ marginRight: 5 }} image={profilePic} userId={user.get('_id')}/>
                    </div>);
                    })}
            {!group.get('members') && <div />}
          </TableCell_1.default>
          <TableCell_1.default style={{ textAlign: 'right', paddingRight: 15 }}>
            <ButtonGroup_1.default>
              {helpers_1.default.canUser('groups:update', true) && (<Button_1.default text={'Edit'} small={true} waves={true} onClick={() => this.onEditGroupClick(group.toJS())}/>)}
              {helpers_1.default.canUser('groups:delete', true) && (<Button_1.default text={'Delete'} style={'danger'} small={true} waves={true} onClick={() => this.onDeleteGroupClick(group.get('_id'))}/>)}
            </ButtonGroup_1.default>
          </TableCell_1.default>
        </TableRow_1.default>);
        });
        return (<div>
        <PageTitle_1.default title={'Customer Groups'} rightComponent={<div className={'uk-grid uk-grid-collapse'}>
              <div className={'uk-width-1-1 mt-15 uk-text-right'}>
                <Button_1.default text={'Create'} flat={false} small={true} waves={false} extraClass={'hover-accent'} onClick={() => this.onCreateGroupClick()}/>
              </div>
            </div>}/>
        <PageContent_1.default padding={0} paddingBottom={0}>
          <Table_1.default headers={[
                <TableHeader_1.default key={0} width={'25%'} height={40} text={'Name'} padding={'8px 8px 8px 15px'}/>,
                <TableHeader_1.default key={1} width={'50%'} text={'Group Members'}/>,
                <TableHeader_1.default key={2} width={130} text={'Group Actions'}/>
            ]}>
            {tableItems}
          </Table_1.default>
        </PageContent_1.default>
      </div>);
    }
}
GroupsContainer.propTypes = {
    groups: prop_types_1.default.object.isRequired,
    fetchGroups: prop_types_1.default.func.isRequired,
    deleteGroup: prop_types_1.default.func.isRequired,
    showModal: prop_types_1.default.func.isRequired
};
const mapStateToProps = state => ({
    groups: state.groupsState.groups
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { fetchGroups: groups_1.fetchGroups, deleteGroup: groups_1.deleteGroup, showModal: common_1.showModal })(GroupsContainer);
