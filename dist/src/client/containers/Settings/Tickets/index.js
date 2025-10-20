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
 *  Updated:    1/20/19 4:46 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const logger_1 = __importDefault(require("../../../logger"));
const jquery_1 = __importDefault(require("jquery"));
const axios_1 = __importDefault(require("api/axios"));
const uikit_1 = __importDefault(require("uikit"));
const helpers_1 = __importDefault(require("lib/helpers"));
const settings_1 = require("actions/settings");
const tickets_1 = require("actions/tickets");
const common_1 = require("actions/common");
const EnableSwitch_1 = __importDefault(require("components/Settings/EnableSwitch"));
const NumberWithSave_1 = __importDefault(require("components/Settings/NumberWithSave"));
const Button_1 = __importDefault(require("components/Button"));
const ButtonGroup_1 = __importDefault(require("components/ButtonGroup"));
const ticketTypeBody_1 = __importDefault(require("./ticketTypeBody"));
const SettingSubItem_1 = __importDefault(require("components/Settings/SettingSubItem"));
const zone_1 = __importDefault(require("components/ZoneBox/zone"));
const ZoneBox_1 = __importDefault(require("components/ZoneBox"));
const Grid_1 = __importDefault(require("components/Grid"));
const editPriorityPartial_1 = __importDefault(require("./editPriorityPartial"));
const GridItem_1 = __importDefault(require("components/Grid/GridItem"));
const SettingItem_1 = __importDefault(require("components/Settings/SettingItem"));
const SingleSelect_1 = __importDefault(require("components/SingleSelect"));
const SplitSettingsPanel_1 = __importDefault(require("components/Settings/SplitSettingsPanel"));
const SpinLoader_1 = __importDefault(require("components/SpinLoader"));
class TicketsSettings extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.getTicketTags = this.getTicketTags.bind(this);
    }
    static toggleEditPriority(e) {
        const $parent = (0, jquery_1.default)(e.target).parents('.priority-wrapper');
        const $v = $parent.find('.view-priority');
        const $e = $parent.find('.edit-priority');
        if ($v && $e) {
            $v.toggleClass('hide');
            $e.toggleClass('hide');
        }
    }
    static toggleEditTag(e) {
        const $target = (0, jquery_1.default)(e.target);
        const $parent = $target.parents('.tag-wrapper');
        const $v = $parent.find('.view-tag');
        const $e = $parent.find('.edit-tag');
        if ($v && $e) {
            $v.toggleClass('hide');
            $e.toggleClass('hide');
        }
    }
    componentDidMount() {
        this.getTicketTags(null, 0);
        const $tagPagination = (0, jquery_1.default)('#tagPagination');
        this.tagsPagination = uikit_1.default.pagination($tagPagination, {
            items: this.props.tagsSettings.totalCount ? this.props.tagsSettings.totalCount : 0,
            itemsOnPage: 16
        });
        $tagPagination.on('select.uk.pagination', this.getTicketTags);
    }
    componentDidUpdate(prevProps) {
        if (prevProps.tagsSettings.totalCount !== this.props.tagsSettings.totalCount) {
            this.tagsPagination.pages = Math.ceil(this.props.tagsSettings.totalCount / 16)
                ? Math.ceil(this.props.tagsSettings.totalCount / 16)
                : 1;
            this.tagsPagination.render();
            if (this.tagsPagination.currentPage > this.tagsPagination.pages - 1)
                this.tagsPagination.selectPage(this.tagsPagination.pages - 1);
        }
    }
    getSetting(name) {
        return this.props.settings.getIn(['settings', name, 'value'])
            ? this.props.settings.getIn(['settings', name, 'value'])
            : '';
    }
    getTicketTypes() {
        return this.props.settings && this.props.settings.get('ticketTypes')
            ? this.props.settings.get('ticketTypes').toArray()
            : [];
    }
    getPriorities() {
        return this.props.settings && this.props.settings.get('priorities')
            ? this.props.settings.get('priorities').toArray()
            : [];
    }
    getTicketTags(e, page) {
        if (e)
            e.preventDefault();
        this.props.tagsUpdateCurrentPage(page);
        this.props.getTagsWithPage({ limit: 16, page });
    }
    onDefaultTicketTypeChange(e) {
        this.props.updateSetting({ name: 'ticket:type:default', value: e.target.value, stateName: 'defaultTicketType' });
    }
    onAllowPublicTicketsChange(e) {
        this.props.updateSetting({
            name: 'allowPublicTickets:enable',
            value: e.target.checked,
            stateName: 'allowPublicTickets',
            noSnackbar: true
        });
    }
    onAllowAgentUserTicketsChange(e) {
        this.props.updateSetting({
            name: 'allowAgentUserTickets:enable',
            value: e.target.checked,
            stateName: 'allowAgentUserTickets',
            noSnackbar: true
        });
    }
    onShowOverdueChange(e) {
        this.props.updateSetting({
            name: 'showOverdueTickets:enable',
            value: e.target.checked,
            stateName: 'showOverdueTickets',
            noSnackbar: true
        });
    }
    onPlayNewTicketSoundChange(e) {
        this.props.updateSetting({
            name: 'playNewTicketSound:enable',
            value: e.target.checked,
            stateName: 'playNewTicketSound',
            noSnackbar: true
        });
    }
    showModal(e, modal, props) {
        e.preventDefault();
        this.props.showModal(modal, props);
    }
    onRemovePriorityClicked(e, priority) {
        e.preventDefault();
        this.props.showModal('DELETE_PRIORITY', { priority });
    }
    onSubmitUpdateTag(e, tagId) {
        e.preventDefault();
        e.persist();
        const name = e.target.name.value;
        if (name.length < 2)
            return helpers_1.default.UI.showSnackbar('Invalid Tag Name', true);
        axios_1.default
            .put(`/api/v2/tags/${tagId}`, { name })
            .then(res => {
            TicketsSettings.toggleEditTag(e);
            helpers_1.default.UI.showSnackbar(`Tag: ${res.data.tag.name} updated successfully`);
            this.getTicketTags(null, this.tagsPagination.currentPage);
        })
            .catch(err => {
            if (!err.response)
                return logger_1.default.error(err);
            const errorText = err.response.data.error;
            logger_1.default.error(errorText, err.response);
            helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
        });
    }
    onRemoveTagClicked(e, tag) {
        uikit_1.default.modal.confirm(`Really delete tag <strong>${tag.get()}</strong><br />
        <i style="font-size: 13px; color: #e53935">This will remove the tag from all associated tickets.</i>`, () => {
            axios_1.default
                .delete(`/api/v2/tags/${tag.get('_id')}`)
                .then(res => {
                if (res.data.success) {
                    helpers_1.default.UI.showSnackbar(`Successfully removed tag: ${tag.get('name')}`);
                    this.getTicketTags(null, this.tagsPagination.currentPage);
                }
            })
                .catch(error => {
                const errorText = error.response.data.error;
                helpers_1.default.UI.showSnackbar(`Error: ${errorText}`, true);
                logger_1.default.error(errorText, error.response);
            });
        }, {
            labels: { Ok: 'Yes', Cancel: 'No' },
            confirmButtonClass: 'md-btn-danger'
        });
    }
    render() {
        const { active, viewdata } = this.props;
        const mappedTypes = this.getTicketTypes().map(function (type) {
            return { text: type.get('name'), value: type.get('_id') };
        });
        return (<div className={active ? 'active' : 'hide'}>
        <SettingItem_1.default title={'Default Ticket Type'} subtitle={'Default ticket type for newly created tickets.'} component={<SingleSelect_1.default items={mappedTypes} defaultValue={this.getSetting('defaultTicketType')} onSelectChange={e => {
                    this.onDefaultTicketTypeChange(e);
                }} width={'50%'} showTextbox={false}/>}/>
        <SettingItem_1.default title={'Allow Public Tickets'} subtitle={<div>
              Allow the creation of tickets by users that are unregistered. (
              <a href={viewdata.get('hosturl') + '/newissue'}>{viewdata.get('hosturl') + '/newissue'}</a>)
            </div>} component={<EnableSwitch_1.default stateName={'allowPublicTickets'} label={'Enable'} checked={this.getSetting('allowPublicTickets')} onChange={e => {
                    this.onAllowPublicTicketsChange(e);
                }}/>}/>
        <SettingItem_1.default title={'Allow Agents to Submit Tickets on Behalf of User'} subtitle={<div>Allow the creation of tickets by agents on behalf of users.</div>} tooltip={'Setting takes affect after refresh.'} component={<EnableSwitch_1.default stateName={'allowAgentUserTickets'} label={'Enable'} checked={this.getSetting('allowAgentUserTickets')} onChange={e => {
                    this.onAllowAgentUserTicketsChange(e);
                }}/>}/>
        <SettingItem_1.default title={'Show Overdue Tickets'} subtitle={'Enable/Disable flashing of tickets based on SLA time of type priority.'} tooltip={'If disabled, priority SLA times will not mark tickets overdue.'} component={<EnableSwitch_1.default stateName={'showOverdueTickets'} label={'Enable'} checked={this.getSetting('showOverdueTickets')} onChange={e => {
                    this.onShowOverdueChange(e);
                }}/>}/>
        {/* TODO: MOVE TO USER PREFS WHEN IMPL */}
        {/*<SettingItem*/}
        {/*  title={'Play New Ticket Sound'}*/}
        {/*  subtitle={'Enable/Disable playing an audio notification when a new ticket is submitted.'}*/}
        {/*  tooltip={'[GLOBAL] This setting applies to all users.'}*/}
        {/*  component={*/}
        {/*    <EnableSwitch*/}
        {/*      stateName={'playNewTicketSound'}*/}
        {/*      label={'Enable'}*/}
        {/*      checked={this.getSetting('playNewTicketSound')}*/}
        {/*      onChange={e => {*/}
        {/*        this.onPlayNewTicketSoundChange(e)*/}
        {/*      }}*/}
        {/*    />*/}
        {/*  }*/}
        {/*/>*/}
        <SettingItem_1.default title={'Minimum Subject Length'} subtitle={'Minimum character limit for ticket subject'} component={<NumberWithSave_1.default stateName={'minSubjectLength'} settingName={'ticket:minlength:subject'} value={this.getSetting('minSubjectLength')} width={'40%'}/>}/>
        <SettingItem_1.default title={'Minimum Issue Length'} subtitle={'Minimum character limit for ticket issue'} component={<NumberWithSave_1.default stateName={'minIssueLength'} settingName={'ticket:minlength:issue'} value={this.getSetting('minIssueLength')} width={'40%'}/>}/>
        <SplitSettingsPanel_1.default title={'Ticket Types'} subtitle={'Create/Modify Ticket Types'} rightComponent={<Button_1.default text={'Create'} style={'success'} flat={true} extraClass={'md-btn-wave'} onClick={e => {
                    this.showModal(e, 'CREATE_TICKET_TYPE');
                }}/>} menuItems={this.getTicketTypes().map(function (type) {
                return { key: type.get('_id'), title: type.get('name'), bodyComponent: <ticketTypeBody_1.default type={type}/> };
            })}/>
        <SettingItem_1.default title={'Ticket Priorities'} subtitle={'Ticket priorities set the level of SLAs for each ticket.'} component={<Button_1.default text={'Create'} style={'success'} flat={true} waves={true} extraClass={'mt-10 right'} onClick={e => this.showModal(e, 'CREATE_PRIORITY')}/>}>
          <zone_1.default>
            {this.getPriorities().map(p => {
                const disableRemove = p.get('default') ? p.get('default') : false;
                return (<ZoneBox_1.default key={p.get('_id')} extraClass={'priority-wrapper'}>
                  <SettingSubItem_1.default parentClass={'view-priority'} title={p.get('name')} titleCss={{ color: p.get('htmlColor') }} subtitle={<div>
                        SLA Overdue: <strong>{p.get('durationFormatted')}</strong>
                      </div>} component={<ButtonGroup_1.default classNames={'uk-float-right'}>
                        <Button_1.default text={'Edit'} small={true} onClick={e => TicketsSettings.toggleEditPriority(e)}/>
                        <Button_1.default text={'Remove'} small={true} style={'danger'} disabled={disableRemove} onClick={e => this.onRemovePriorityClicked(e, p)}/>
                      </ButtonGroup_1.default>}/>
                  <editPriorityPartial_1.default priority={p}/>
                </ZoneBox_1.default>);
            })}
          </zone_1.default>
        </SettingItem_1.default>
        <SettingItem_1.default title={'Ticket Tags'} subtitle={'Create/Modify Ticket Tags'} component={<Button_1.default text={'Create'} style={'success'} flat={true} waves={true} extraClass={'mt-10 right'} onClick={e => this.showModal(e, 'CREATE_TAG', { page: 'settings', currentPage: this.props.tagsSettings.currentPage })}/>} footer={<ul id={'tagPagination'} className={'uk-pagination'}/>}>
          <Grid_1.default extraClass={'uk-margin-medium-bottom'}>
            {this.props.tagsSettings.tags.size < 1 && (<div style={{ width: '100%', padding: '55px', textAlign: 'center' }}>
                <h3 style={{ fontSize: '24px', fontWeight: '300' }}>No Tags Found</h3>
              </div>)}
            <SpinLoader_1.default active={this.props.tagsSettings.loading} extraClass={'panel-bg'}/>
            <GridItem_1.default width={'1-1'}>
              <Grid_1.default extraClass={'zone ml-0'}>
                {this.props.tagsSettings.tags.map(i => {
                return (<GridItem_1.default width={'1-2'} key={i.get('_id')} extraClass={'tag-wrapper br bb'}>
                      <Grid_1.default extraClass={'view-tag'}>
                        <GridItem_1.default width={'1-1'}>
                          <ZoneBox_1.default>
                            <Grid_1.default>
                              <GridItem_1.default width={'1-2'}>
                                <h5 style={{
                        fontSize: '16px',
                        lineHeight: '31px',
                        margin: 0,
                        padding: 0,
                        fontWeight: 300
                    }}>
                                  {i.get('name')}
                                </h5>
                              </GridItem_1.default>
                              <GridItem_1.default width={'1-2'} extraClass={'uk-text-right'}>
                                <ButtonGroup_1.default classNames={'mt-5'}>
                                  <Button_1.default text={'edit'} flat={true} waves={true} small={true} onClick={e => TicketsSettings.toggleEditTag(e)}/>
                                  <Button_1.default text={'remove'} flat={true} waves={true} style={'danger'} small={true} onClick={e => this.onRemoveTagClicked(e, i)}/>
                                </ButtonGroup_1.default>
                              </GridItem_1.default>
                            </Grid_1.default>
                          </ZoneBox_1.default>
                        </GridItem_1.default>
                      </Grid_1.default>
                      <Grid_1.default extraClass={'edit-tag z-box uk-clearfix nbt hide'} style={{ paddingTop: '5px' }}>
                        <GridItem_1.default width={'1-1'}>
                          <form onSubmit={e => this.onSubmitUpdateTag(e, i.get('_id'))}>
                            <Grid_1.default>
                              <GridItem_1.default width={'2-3'}>
                                <input type='text' className={'md-input'} name={'name'} defaultValue={i.get('name')}/>
                              </GridItem_1.default>
                              <GridItem_1.default width={'1-3'} style={{ paddingTop: '10px' }}>
                                <ButtonGroup_1.default classNames={'uk-float-right uk-text-right'}>
                                  <Button_1.default text={'cancel'} flat={true} waves={true} small={true} onClick={e => TicketsSettings.toggleEditTag(e)}/>
                                  <Button_1.default type={'submit'} text={'save'} flat={true} waves={true} small={true} style={'success'}/>
                                </ButtonGroup_1.default>
                              </GridItem_1.default>
                            </Grid_1.default>
                          </form>
                        </GridItem_1.default>
                      </Grid_1.default>
                    </GridItem_1.default>);
            })}
              </Grid_1.default>
            </GridItem_1.default>
          </Grid_1.default>
        </SettingItem_1.default>
      </div>);
    }
}
TicketsSettings.propTypes = {
    active: prop_types_1.default.bool.isRequired,
    viewdata: prop_types_1.default.object.isRequired,
    settings: prop_types_1.default.object.isRequired,
    tagsSettings: prop_types_1.default.object.isRequired,
    updateSetting: prop_types_1.default.func.isRequired,
    getTagsWithPage: prop_types_1.default.func.isRequired,
    tagsUpdateCurrentPage: prop_types_1.default.func.isRequired,
    showModal: prop_types_1.default.func.isRequired
};
const mapStateToProps = state => ({
    viewdata: state.common.viewdata,
    settings: state.settings.settings,
    tagsSettings: state.tagsSettings
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { updateSetting: settings_1.updateSetting, getTagsWithPage: tickets_1.getTagsWithPage, tagsUpdateCurrentPage: tickets_1.tagsUpdateCurrentPage, showModal: common_1.showModal })(TicketsSettings);
