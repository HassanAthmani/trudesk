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
 *  Updated:    6/23/19 6:12 PM
 *  Copyright (c) 2014-2019 Trudesk, Inc. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const tickets_1 = require("actions/tickets");
const common_1 = require("actions/common");
const BaseModal_1 = __importDefault(require("containers/Modals/BaseModal"));
const Button_1 = __importDefault(require("components/Button"));
const logger_1 = __importDefault(require("../../logger"));
const axios_1 = __importDefault(require("api/axios"));
const jquery_1 = __importDefault(require("jquery"));
const helpers_1 = __importDefault(require("lib/helpers"));
const socketEventConsts_1 = require("serverSocket/socketEventConsts");
class AddTagsModal extends react_1.default.Component {
    componentDidMount() {
        this.props.getTagsWithPage({ limit: -1, page: 0 });
    }
    componentDidUpdate() {
        helpers_1.default.setupChosen();
        if (!(0, jquery_1.default)(this.select).val() && this.props.currentTags && this.props.currentTags.length > 0)
            (0, jquery_1.default)(this.select).val(this.props.currentTags);
        (0, jquery_1.default)(this.select).trigger('chosen:updated');
    }
    onCreateTagClicked(e) {
        e.preventDefault();
        this.props.hideModal();
        setTimeout(() => {
            this.props.showModal('CREATE_TAG');
        }, 300);
    }
    onSubmit(e) {
        e.preventDefault();
        let selectedTags = (0, jquery_1.default)(e.target.tags).val();
        if (!selectedTags)
            selectedTags = [];
        axios_1.default
            .put(`/api/v2/tickets/${this.props.ticketId}`, {
            tags: selectedTags
        })
            .then(() => {
            this.props.socket.emit(socketEventConsts_1.TICKETS_UI_TAGS_UPDATE, { ticketId: this.props.ticketId });
            this.closeButton.click();
        })
            .catch(error => {
            logger_1.default.error(error);
            helpers_1.default.UI.showSnackbar(error, true);
        });
    }
    onClearClicked() {
        axios_1.default
            .put(`/api/v2/tickets/${this.props.ticketId}`, {
            tags: []
        })
            .then(() => {
            (0, jquery_1.default)(this.select)
                .val('')
                .trigger('chosen:updated');
            this.props.socket.emit(socketEventConsts_1.TICKETS_UI_TAGS_UPDATE, { ticketId: this.props.ticketId });
        })
            .catch(error => {
            logger_1.default.error(error);
            helpers_1.default.UI.showSnackbar(error, true);
        });
    }
    render() {
        const mappedTags = this.props.tagsSettings.tags &&
            this.props.tagsSettings.tags
                .map(tag => {
                return {
                    text: tag.get('name'),
                    value: tag.get('_id')
                };
            })
                .toArray();
        return (<BaseModal_1.default options={{ bgclose: false }}>
        <div className={'uk-clearfix'}>
          <h5 style={{ fontWeight: 300 }}>Add Tags</h5>
          <div>
            <form className='nomargin' onSubmit={e => this.onSubmit(e)}>
              <div className='search-container'>
                <select name='tags' id='tags' className='chosen-select' multiple data-placeholder=' ' data-noresults='No Tags Found for ' ref={r => (this.select = r)}>
                  {mappedTags.map(tag => (<option key={tag.value} value={tag.value}>
                      {tag.text}
                    </option>))}
                </select>
                <button type='button' style={{ borderRadius: 0 }} onClick={e => this.onCreateTagClicked(e)}>
                  <i className='material-icons' style={{ marginRight: 0 }}>
                    add
                  </i>
                </button>
              </div>

              <div className='left' style={{ marginTop: 15 }}>
                <Button_1.default type={'button'} text={'Clear'} small={true} flat={true} style={'danger'} onClick={e => this.onClearClicked(e)}/>
              </div>
              <div className='right' style={{ marginTop: 15 }}>
                <Button_1.default type={'button'} text={'Cancel'} style={'secondary'} small={true} flat={true} waves={true} extraClass={'uk-modal-close'} ref={r => (this.closeButton = r)}/>
                <Button_1.default type={'submit'} text={'Save Tags'} style={'success'} small={true} waves={true}/>
              </div>
            </form>
          </div>
        </div>
      </BaseModal_1.default>);
    }
}
AddTagsModal.propTypes = {
    ticketId: prop_types_1.default.string.isRequired,
    currentTags: prop_types_1.default.array,
    tagsSettings: prop_types_1.default.object.isRequired,
    getTagsWithPage: prop_types_1.default.func.isRequired,
    socket: prop_types_1.default.object.isRequired,
    showModal: prop_types_1.default.func.isRequired,
    hideModal: prop_types_1.default.func.isRequired
};
const mapStateToProps = state => ({
    tagsSettings: state.tagsSettings,
    socket: state.shared.socket
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { getTagsWithPage: tickets_1.getTagsWithPage, showModal: common_1.showModal, hideModal: common_1.hideModal })(AddTagsModal);
