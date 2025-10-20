"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const logger_1 = __importDefault(require("../../logger"));
const axios_1 = __importDefault(require("axios"));
const notices_1 = require("actions/notices");
const common_1 = require("actions/common");
const socketEventConsts_1 = require("serverSocket/socketEventConsts");
const PageTitle_1 = __importDefault(require("components/PageTitle"));
const PageContent_1 = __importDefault(require("components/PageContent"));
const Table_1 = __importDefault(require("components/Table"));
const TableHeader_1 = __importDefault(require("components/Table/TableHeader"));
const TableCell_1 = __importDefault(require("components/Table/TableCell"));
const TableRow_1 = __importDefault(require("components/Table/TableRow"));
const ButtonGroup_1 = __importDefault(require("components/ButtonGroup"));
const Button_1 = __importDefault(require("components/Button"));
const helpers_1 = __importDefault(require("lib/helpers"));
const uikit_1 = __importDefault(require("uikit"));
const react_helmet_async_1 = require("react-helmet-async");
const TitleContext_1 = __importDefault(require("app/TitleContext"));
class NoticeContainer extends react_1.default.Component {
    constructor(props) {
        super(props);
    }
    componentDidMount() {
        this.props.fetchNotices();
    }
    componentDidUpdate() {
        helpers_1.default.resizeAll();
    }
    componentWillUnmount() {
        this.props.unloadNotices();
    }
    onActivateNotice(noticeId) {
        if (!helpers_1.default.canUser('notices:activate')) {
            helpers_1.default.UI.showSnackbar('Unauthorized', true);
            return;
        }
        axios_1.default
            .put('/api/v2/notices/' + noticeId + '/activate', { active: true })
            .then(() => {
            this.props.socket.emit(socketEventConsts_1.NOTICE_SHOW, { noticeId });
        })
            .catch(err => {
            logger_1.default.error(err);
            helpers_1.default.UI.showSnackbar(err, true);
        });
    }
    onDeactivateNotice() {
        axios_1.default
            .get('/api/v2/notices/clear')
            .then(() => {
            this.props.socket.emit(socketEventConsts_1.NOTICE_CLEAR);
            helpers_1.default.UI.showSnackbar('Notice has been deactivated', false);
        })
            .catch(err => {
            logger_1.default.error(err);
            helpers_1.default.UI.showSnackbar(err, true);
        });
    }
    onEditNotice(notice) {
        this.props.showModal('EDIT_NOTICE', { notice });
    }
    onDeleteNotice(noticeId) {
        uikit_1.default.modal.confirm(`<h2>Are you sure?</h2>
        <p style="font-size: 15px;">
            <span class="uk-text-danger" style="font-size: 15px;">This is a permanent action.</span> 
        </p>
        `, () => {
            this.props.deleteNotice({ _id: noticeId });
        }, {
            labels: { Ok: 'Yes', Cancel: 'No' },
            confirmButtonClass: 'md-btn-danger'
        });
    }
    render() {
        const tableItems = this.props.notices.map(notice => {
            const formattedDate = helpers_1.default.formatDate(notice.get('date'), helpers_1.default.getShortDateFormat()) +
                ', ' +
                helpers_1.default.formatDate(notice.get('date'), helpers_1.default.getTimeFormat());
            return (<TableRow_1.default key={notice.get('_id')} className={'vam nbb'} clickable={false}>
          <TableCell_1.default style={{ padding: '18px 15px' }}>
            <span style={{ display: 'block', width: 15, height: 15, backgroundColor: notice.get('color') }}/>
          </TableCell_1.default>
          <TableCell_1.default style={{ fontWeight: 500, padding: '18px 5px' }}>{notice.get('name')}</TableCell_1.default>
          <TableCell_1.default style={{ padding: '18px 5px' }}>{notice.get('message')}</TableCell_1.default>
          <TableCell_1.default style={{ padding: '18px 5px' }}>{formattedDate}</TableCell_1.default>
          <TableCell_1.default>
            <ButtonGroup_1.default>
              <Button_1.default icon={'spatial_audio_off'} style={'success'} small={true} waves={true} onClick={() => this.onActivateNotice(notice.get('_id'))}/>
              <Button_1.default icon={'edit'} extraClass={'hover-primary'} small={true} waves={true} onClick={() => this.onEditNotice(notice.toJS())}/>
              <Button_1.default icon={'delete'} extraClass={'hover-danger'} small={true} waves={true} onClick={() => this.onDeleteNotice(notice.get('_id'))}/>
            </ButtonGroup_1.default>
          </TableCell_1.default>
        </TableRow_1.default>);
        });
        return (<div>
        <TitleContext_1.default.Consumer>
          {({ title }) => (<react_helmet_async_1.Helmet>
              <title>{title} Notices</title>
            </react_helmet_async_1.Helmet>)}
        </TitleContext_1.default.Consumer>
        <PageTitle_1.default title={'Notices'} shadow={false} rightComponent={<div className={'uk-grid uk-grid-collapse'}>
              <div className={'uk-width-1-1 mt-15 uk-text-right'}>
                {helpers_1.default.canUser('notices:deactivate') && (<Button_1.default text={'Deactivate'} flat={false} small={true} waves={false} extraClass={'hover-accent'} onClick={() => this.onDeactivateNotice()}/>)}
                {helpers_1.default.canUser('notices:create') && (<Button_1.default text={'Create'} flat={false} small={true} waves={false} extraClass={'hover-success'} onClick={() => {
                        this.props.showModal('CREATE_NOTICE');
                    }}/>)}
              </div>
            </div>}/>
        <PageContent_1.default padding={0} paddingBottom={0} extraClass={'uk-position-relative'}>
          <Table_1.default style={{ margin: 0 }} extraClass={'pDataTable'} stickyHeader={true} striped={true} headers={[
                <TableHeader_1.default key={0} width={45} height={50} text={''}/>,
                <TableHeader_1.default key={1} width={'20%'} text={'Name'}/>,
                <TableHeader_1.default key={2} width={'60%'} text={'Message'}/>,
                <TableHeader_1.default key={3} width={'10%'} text={'Date'}/>,
                <TableHeader_1.default key={4} width={150} text={''}/>
            ]}>
            {!this.props.loading && this.props.notices.size < 1 && (<TableRow_1.default clickable={false}>
                <TableCell_1.default colSpan={10}>
                  <h5 style={{ margin: 10 }}>No Notices Found</h5>
                </TableCell_1.default>
              </TableRow_1.default>)}
            {tableItems}
          </Table_1.default>
        </PageContent_1.default>
      </div>);
    }
}
NoticeContainer.propTypes = {
    socket: prop_types_1.default.object.isRequired,
    notices: prop_types_1.default.object.isRequired,
    loading: prop_types_1.default.bool.isRequired,
    fetchNotices: prop_types_1.default.func.isRequired,
    deleteNotice: prop_types_1.default.func.isRequired,
    unloadNotices: prop_types_1.default.func.isRequired,
    showModal: prop_types_1.default.func.isRequired
};
const mapStateToProps = state => ({
    socket: state.shared.socket,
    notices: state.noticesState.notices,
    loading: state.noticesState.loading
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, {
    fetchNotices: notices_1.fetchNotices,
    deleteNotice: notices_1.deleteNotice,
    unloadNotices: notices_1.unloadNotices,
    showModal: common_1.showModal
})(NoticeContainer);
