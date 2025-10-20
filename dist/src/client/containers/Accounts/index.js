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
 *  Updated:    2/22/19 11:18 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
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
const common_1 = require("actions/common");
const accounts_1 = require("actions/accounts");
const Avatar_1 = __importDefault(require("components/Avatar/Avatar"));
const TruCard_1 = __importDefault(require("components/TruCard"));
const PageTitle_1 = __importDefault(require("components/PageTitle"));
const Grid_1 = __importDefault(require("components/Grid"));
const GridItem_1 = __importDefault(require("components/Grid/GridItem"));
const PageContent_1 = __importDefault(require("components/PageContent"));
const DropdownItem_1 = __importDefault(require("components/Dropdown/DropdownItem"));
const ButtonGroup_1 = __importDefault(require("components/ButtonGroup"));
const Button_1 = __importDefault(require("components/Button"));
const react_infinite_scroller_1 = __importDefault(require("react-infinite-scroller"));
const helpers_1 = __importDefault(require("lib/helpers"));
const react_helmet_async_1 = require("react-helmet-async");
const TitleContext_1 = __importDefault(require("app/TitleContext"));
let AccountsContainer = class AccountsContainer extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.initialLoad = true;
        this.hasMore = true;
        this.pageStart = -1;
        (0, mobx_1.makeObservable)(this);
        this.getUsersWithPage = this.getUsersWithPage.bind(this);
    }
    componentDidMount() {
        this.initialLoad = false;
    }
    componentDidUpdate() {
        helpers_1.default.resizeFullHeight();
    }
    componentWillUnmount() {
        this.props.unloadAccounts();
    }
    onEditAccountClicked(e, user) {
        e.preventDefault(e);
        const canEditAccount = helpers_1.default.hasHierarchyOverRole(user.getIn(['role', '_id']));
        this.props.showModal('EDIT_ACCOUNT', {
            edit: canEditAccount,
            user: user.toJS(),
            roles: this.props.common.roles,
            groups: this.props.common.groups
        });
    }
    onDeleteAccountClicked(e, user) {
        e.preventDefault();
        this.props.deleteAccount({ username: user.get('username') });
    }
    onEnableAccountClicked(e, user) {
        e.preventDefault();
        this.props.enableAccount({ username: user.get('username') });
    }
    getUsersWithPage(page) {
        this.hasMore = false;
        this.props.fetchAccounts({ page, limit: 25, type: this.props.view, showDeleted: true }).then(({ response }) => {
            this.hasMore = response.count >= 25;
        });
    }
    onSearchKeyUp(e) {
        const keyCode = e.keyCode || e.which;
        const search = e.target.value;
        if (keyCode === 13) {
            if (search.length > 2) {
                this.props.unloadAccounts().then(() => {
                    this.hasMore = false;
                    this.props.fetchAccounts({ limit: -1, search: search }).then(({ response }) => {
                        this.pageStart = -1;
                        this.hasMore = response.count >= 25;
                    });
                });
            }
            else if (search.length === 0) {
                this.props.unloadAccounts().then(() => {
                    this.pageStart = -1;
                    this.getUsersWithPage(0);
                });
            }
        }
    }
    render() {
        const items = this.props.accountsState.accounts &&
            this.props.accountsState.accounts.map(user => {
                const userImage = user.get('image') || 'defaultProfile.jpg';
                let actionMenu = [<DropdownItem_1.default key={0} text={'Edit'} onClick={e => this.onEditAccountClicked(e, user)}/>];
                if (user.get('deleted'))
                    actionMenu.push(<DropdownItem_1.default key={2} text={'Enable'} onClick={e => this.onEnableAccountClicked(e, user)}/>);
                else
                    actionMenu.push(<DropdownItem_1.default key={1} text={'Delete'} extraClass={'uk-text-danger'} onClick={e => this.onDeleteAccountClicked(e, user)}/>);
                const isAdmin = user.getIn(['role', 'isAdmin']) || false;
                const isAgent = user.getIn(['role', 'isAgent']) || false;
                const customer = !isAdmin && !isAgent;
                const isDeleted = user.get('deleted') || false;
                return (<GridItem_1.default key={user.get('_id')} width={'1-5'} xLargeWidth={'1-6'} extraClass={'mb-25'}>
            <TruCard_1.default loaderActive={user.get('loading')} menu={actionMenu} extraHeadClass={(isAdmin ? 'tru-card-head-admin' : '') +
                        (!isAdmin && isAgent ? 'tru-card-head-agent' : '') +
                        (isDeleted ? ' tru-card-head-deleted' : '')} header={<div>
                  <div className='account-image relative uk-display-inline-block'>
                    <Avatar_1.default size={82} userId={user.get('_id')} image={userImage} style={{ marginTop: 10 }} showBorder={true} borderColor={'#ffffff'} showLargerBubble={true}/>
                  </div>
                  <h3 className='tru-card-head-text uk-text-center'>
                    {user.get('fullname')}
                    <span className='uk-text-truncate'>{user.get('title')}</span>
                  </h3>
                </div>} content={<ul className='tru-list'>
                  <li>
                    <div className='tru-list-content'>
                      <span className='tru-list-heading'>Role</span>
                      <span className='uk-text-small uk-text-muted'>{user.getIn(['role', 'name'])}</span>
                    </div>
                  </li>
                  <li>
                    <div className='tru-list-content'>
                      <span className='tru-list-heading'>Email</span>
                      <span className='uk-text-small uk-text-muted'>
                        <a href={`mailto:${user.get('email')}`}>{user.get('email')}</a>
                      </span>
                    </div>
                  </li>
                  <li>
                    {customer && user.get('groups') && (<div className='tru-list-content'>
                        <span className='tru-list-heading'>Groups</span>
                        <span className='uk-text-small uk-text-muted uk-text-truncate'>
                          {user.get('groups').map(group => {
                                return group.get('name') + (user.get('groups').toArray().length > 1 ? ', ' : '');
                            })}
                        </span>
                      </div>)}
                    {!customer && user.get('teams') && (<div className='tru-list-content'>
                        <span className='tru-list-heading'>Teams</span>
                        <span className='uk-text-small uk-text-muted uk-text-truncate'>
                          {user.get('teams').map(team => {
                                return team.get('name') + (user.get('teams').toArray().length > 1 ? ', ' : '');
                            })}
                        </span>
                      </div>)}
                  </li>
                  {!customer && user.get('departments') && (<li>
                      <div className='tru-list-content'>
                        <span className='tru-list-heading'>Departments</span>
                        <span className='uk-text-small uk-text-muted uk-text-truncate'>
                          {user.get('departments').map(department => {
                                return department.get('name') + (user.get('departments').toArray().length > 1 ? ', ' : '');
                            })}
                        </span>
                      </div>
                    </li>)}
                </ul>}/>
          </GridItem_1.default>);
            });
        return (<div>
        <TitleContext_1.default.Consumer>
          {({ title }) => (<react_helmet_async_1.Helmet>
              <title>{title} Accounts</title>
            </react_helmet_async_1.Helmet>)}
        </TitleContext_1.default.Consumer>
        <PageTitle_1.default title={this.props.title} rightComponent={<div className={'uk-grid1 uk-grid-collapse1'} style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
              <ButtonGroup_1.default classNames={'uk-clearfix uk-float-right mr-15'}>
                <Button_1.default text={'Create'} hasDropdown={false} flat={false} small={true} waves={false} extraClass={'hover-accent'} onClick={() => this.props.showModal('CREATE_ACCOUNT')}/>
              </ButtonGroup_1.default>
            </div>}/>
        <PageContent_1.default id={'accounts-page-content'}>
          <react_infinite_scroller_1.default pageStart={this.pageStart} loadMore={this.getUsersWithPage} hasMore={this.hasMore} initialLoad={this.initialLoad} threshold={25} loader={<div className={'uk-width-1-1 uk-text-center'} key={0}>
                <i className={'uk-icon-refresh uk-icon-spin'}/>
              </div>} useWindow={false} getScrollParent={() => document.getElementById('accounts-page-content')}>
            <Grid_1.default gutterSize={'medium'}>{items}</Grid_1.default>
          </react_infinite_scroller_1.default>
        </PageContent_1.default>
      </div>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], AccountsContainer.prototype, "initialLoad", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], AccountsContainer.prototype, "hasMore", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], AccountsContainer.prototype, "pageStart", void 0);
AccountsContainer = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], AccountsContainer);
AccountsContainer.propTypes = {
    title: prop_types_1.default.string.isRequired,
    view: prop_types_1.default.string.isRequired,
    fetchAccounts: prop_types_1.default.func.isRequired,
    deleteAccount: prop_types_1.default.func.isRequired,
    enableAccount: prop_types_1.default.func.isRequired,
    unloadAccounts: prop_types_1.default.func.isRequired,
    showModal: prop_types_1.default.func.isRequired,
    common: prop_types_1.default.object.isRequired,
    shared: prop_types_1.default.object.isRequired,
    accountsState: prop_types_1.default.object.isRequired
};
AccountsContainer.defaultProps = {
    title: 'Accounts',
    view: 'requesters'
};
const mapStateToProps = state => ({
    shared: state.shared,
    accountsState: state.accountsState,
    common: state.common
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { fetchAccounts: accounts_1.fetchAccounts, deleteAccount: accounts_1.deleteAccount, enableAccount: accounts_1.enableAccount, unloadAccounts: accounts_1.unloadAccounts, showModal: common_1.showModal })(AccountsContainer);
