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
 *  Updated:    3/30/19 3:10 AM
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
const mobx_1 = require("mobx");
const mobx_react_1 = require("mobx-react");
const react_redux_1 = require("react-redux");
const teams_1 = require("actions/teams");
const groups_1 = require("actions/groups");
const departments_1 = require("actions/departments");
const BaseModal_1 = __importDefault(require("containers/Modals/BaseModal"));
const helpers_1 = __importDefault(require("lib/helpers"));
const jquery_1 = __importDefault(require("jquery"));
const Button_1 = __importDefault(require("components/Button"));
const MultiSelect_1 = __importDefault(require("components/MultiSelect"));
let EditDepartmentModal = class EditDepartmentModal extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.name = '';
        this.allGroups = false;
        this.publicGroups = false;
        (0, mobx_1.makeObservable)(this);
    }
    componentDidMount() {
        this.props.fetchTeams();
        this.props.fetchGroups({ type: 'all' });
        this.name = this.props.department.get('name');
        this.allGroups = this.props.department.get('allGroups');
        this.publicGroups = this.allGroups ? true : this.props.department.get('publicGroups');
        helpers_1.default.UI.inputs();
        helpers_1.default.UI.reRenderInputs();
        helpers_1.default.formvalidator();
    }
    componentDidUpdate() {
        helpers_1.default.UI.reRenderInputs();
        if (this.allGroups)
            this.groupSelect.selectAll();
    }
    componentWillUnmount() {
        this.props.unloadTeams();
        this.props.unloadGroups();
    }
    onInputChange(e) {
        this.name = e.target.value;
    }
    onFormSubmit(e) {
        e.preventDefault();
        const $form = (0, jquery_1.default)(e.target);
        if (!$form.isValid(null, null, false))
            return false;
        const payload = {
            _id: this.props.department.get('_id'),
            name: this.name,
            teams: this.teamsSelect.getSelected(),
            allGroups: this.allGroups,
            publicGroups: this.publicGroups,
            groups: this.allGroups ? [] : this.groupSelect.getSelected()
        };
        this.props.updateDepartment(payload);
    }
    render() {
        const { department } = this.props;
        const departmentTeams = department.get('teams');
        const departmentGroups = department.get('groups');
        const mappedTeams = this.props.teams
            .map(team => {
            return { text: team.get('name'), value: team.get('_id') };
        })
            .toArray();
        const mappedGroups = this.props.groups
            .map(group => {
            return { text: group.get('name'), value: group.get('_id') };
        })
            .toArray();
        return (<BaseModal_1.default {...this.props} options={{ bgclose: false }}>
        <div className={'mb-25'}>
          <h2>Edit Department: {department.get('name')}</h2>
        </div>
        <form className={'uk-form-stacked'} onSubmit={e => this.onFormSubmit(e)}>
          <div className={'uk-margin-medium-bottom'}>
            <label>Department Name</label>
            <input type='text' className={'md-input'} value={this.name} onChange={e => this.onInputChange(e)} data-validation='length' data-validation-length={'min2'} data-validation-error-msg={'Please enter a valid department name. (Must contain 2 characters)'}/>
          </div>
          <div className={'uk-margin-medium-bottom'}>
            <label style={{ marginBottom: 5 }}>Teams</label>
            <MultiSelect_1.default items={mappedTeams} initialSelected={departmentTeams ? departmentTeams.map(d => d.get('_id')).toArray() : []} onChange={() => { }} ref={r => (this.teamsSelect = r)}/>
          </div>
          <hr />
          <div className={'uk-margin-medium-bottom uk-clearfix'}>
            <div className='uk-float-left'>
              <h4 style={{ paddingLeft: 2 }}>Access all current and new customer groups?</h4>
            </div>
            <div className='uk-float-right md-switch md-green' style={{ marginTop: 5 }}>
              <label>
                Yes
                <input type='checkbox' checked={this.allGroups} onChange={e => {
                this.allGroups = e.target.checked;
                this.publicGroups = this.allGroups;
                if (this.allGroups)
                    this.groupSelect.selectAll();
                else
                    this.groupSelect.deselectAll();
            }}/>
                <span className={'lever'}/>
              </label>
            </div>
          </div>
          <div className={'uk-margin-medium-bottom uk-clearfix'}>
            <div className='uk-float-left'>
              <h4 style={{ paddingLeft: 2 }}>Access all current and new public groups?</h4>
            </div>
            <div className='uk-float-right md-switch md-green' style={{ marginTop: 1 }}>
              <label>
                Yes
                <input type='checkbox' checked={this.publicGroups} onChange={e => {
                this.publicGroups = e.target.checked;
            }}/>
                <span className={'lever'}/>
              </label>
            </div>
          </div>
          <div className={'uk-margin-medium-bottom'}>
            <label style={{ marginBottom: 5 }}>Customer Groups</label>
            <MultiSelect_1.default items={mappedGroups} onChange={() => { }} initialSelected={departmentGroups ? departmentGroups.map(d => d.get('_id')).toArray() : []} ref={r => (this.groupSelect = r)} disabled={this.allGroups}/>
          </div>
          <div className='uk-modal-footer uk-text-right'>
            <Button_1.default text={'Close'} flat={true} waves={true} extraClass={'uk-modal-close'}/>
            <Button_1.default text={'Save Department'} flat={true} waves={true} style={'primary'} type={'submit'}/>
          </div>
        </form>
      </BaseModal_1.default>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], EditDepartmentModal.prototype, "name", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], EditDepartmentModal.prototype, "allGroups", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], EditDepartmentModal.prototype, "publicGroups", void 0);
EditDepartmentModal = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], EditDepartmentModal);
EditDepartmentModal.propTypes = {
    department: prop_types_1.default.object.isRequired,
    updateDepartment: prop_types_1.default.func.isRequired,
    fetchTeams: prop_types_1.default.func.isRequired,
    unloadTeams: prop_types_1.default.func.isRequired,
    fetchGroups: prop_types_1.default.func.isRequired,
    unloadGroups: prop_types_1.default.func.isRequired,
    teams: prop_types_1.default.object.isRequired,
    groups: prop_types_1.default.object.isRequired
};
const mapStateToProps = state => ({
    teams: state.teamsState.teams,
    groups: state.groupsState.groups
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { updateDepartment: departments_1.updateDepartment, fetchTeams: teams_1.fetchTeams, unloadTeams: teams_1.unloadTeams, fetchGroups: groups_1.fetchGroups, unloadGroups: groups_1.unloadGroups })(EditDepartmentModal);
