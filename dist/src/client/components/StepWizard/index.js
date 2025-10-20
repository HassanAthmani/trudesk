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
const prop_types_1 = __importDefault(require("prop-types"));
const lodash_1 = require("lodash");
const react_redux_1 = require("react-redux");
const clsx_1 = __importDefault(require("clsx"));
const velocity_1 = __importDefault(require("velocity"));
const helpers_1 = __importDefault(require("lib/helpers"));
require("jquery_steps");
require("jquery_actual");
const jquery_1 = __importDefault(require("jquery"));
const uikit_1 = __importDefault(require("uikit"));
class StepWizard extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.onImportStatusChange = data => {
            console.log(data);
        };
        this.init = () => {
            if (!this.wizard.current)
                return;
            const wizard = (0, jquery_1.default)(this.wizard.current);
            wizard.steps({
                headerTag: 'h3',
                bodyTag: 'section',
                transitionEffect: 'slideLeft',
                trigger: 'change',
                cssClass: 'wizard wizard-green',
                onInit: (event, currentIndex) => {
                    this.setContentHeight(wizard, currentIndex);
                    wizard
                        .find('.button_next')
                        .addClass('disabled')
                        .attr('aria-disabled', true)
                        .find('a')
                        .attr('disabled', true);
                    setTimeout(() => {
                        (0, jquery_1.default)(window).resize();
                    }, 100);
                },
                onStepChanging: (event, currentIndex, newIndex) => {
                    if (currentIndex === 0 && newIndex === 1) {
                        if (!this.hasUploaded) {
                            return false;
                        }
                    }
                    return true;
                },
                onStepChanged: (event, currentIndex) => {
                    if (currentIndex === 2) {
                        wizard.find('.steps ul li').each(() => {
                            (0, jquery_1.default)(this).addClass('disabled');
                        });
                        wizard.find('.actions ul li').addClass('disabled');
                        wizard
                            .find('.button_previous')
                            .addClass('disabled')
                            .attr('aria-disabled', true);
                        const statusBox = (0, jquery_1.default)(this.statusBox.current);
                        const statusUL = statusBox.find('ul');
                        statusUL.append('<li>Starting Import...</li>');
                        this.disableUIElements();
                        setTimeout(() => {
                            // Importing...
                            this.props.socket.emit('$trudesk:accounts:importer:send_csv');
                        }, 1000);
                    }
                    (0, jquery_1.default)('.steps .current')
                        .nextAll()
                        .removeClass('done')
                        .addClass('disabled');
                    this.setContentHeight(wizard, currentIndex);
                },
                onFinished: () => {
                    console.log('DONE');
                }
            });
            // Loading Settings
            const progressbar = wizard.find('#progressbar');
            const bar = progressbar.find('.uk-progress-bar');
            const self = this;
            const settings = {
                action: '/accounts/import/csv/upload',
                allow: '*.csv',
                loadstart: () => {
                    bar.css('width', '0%').text('0%');
                    progressbar.removeClass('uk-hidden');
                },
                progress: percent => {
                    percent = Math.ceil(percent);
                    bar.css('width', percent + '%').text(percent + '%');
                },
                notallowed: () => {
                    helpers_1.default.UI.showSnackbar('Invalid File Type. Please upload a CSV file.', true);
                },
                error: err => {
                    console.error(err);
                    helpers_1.default.UI.showSnackbar('An unknown error occurred. Check Console', true);
                },
                allcomplete: response => {
                    response = JSON.parse(response);
                    if (!response.success) {
                        console.log(response);
                        helpers_1.default.UI.showSnackbar('An Error occurred. Check Console', true);
                        return false;
                    }
                    self.hasUploaded = true;
                    // state.csvData = response.contents
                    self.addedUsers = response.addedUsers;
                    self.updatedUsers = response.updatedUsers;
                    wizard.find('.review-list').val(self.reviewRender(response.addedUsers, response.updatedUsers));
                    bar.css('width', '100%').text('100%');
                    setTimeout(function () {
                        progressbar.addClass('uk-hidden');
                        wizard.steps('setStep', 1);
                    }, 1000);
                    // helpers.UI.showSnackbar('Upload Complete', false);
                }
            };
            uikit_1.default.uploadSelect(wizard.find('#upload-select'), settings);
            uikit_1.default.uploadDrop(wizard.find('#upload-drop'), settings);
        };
        this.show = () => {
            if (!this.container.current)
                return;
            this.container.current.classList.remove('uk-hidden');
        };
        this.hide = () => {
            if (!this.container.current)
                return;
            this.container.current.classList.add('uk-hidden');
        };
        this.onCancelClicked = e => {
            if (typeof this.props.onCancelClicked === 'function')
                this.props.onCancelClicked(e);
        };
        this.disableUIElements = () => {
            (0, jquery_1.default)('.sidebar').css({ width: 0 });
            (0, jquery_1.default)('.side-nav-bottom-panel').css({ width: 0 });
            (0, jquery_1.default)('#page-content').css({ marginLeft: 0 });
            (0, jquery_1.default)('.top-menu').css({ display: 'none' });
            (0, jquery_1.default)('.js-wizard-select-wrapper').css({ display: 'none' });
            (0, jquery_1.default)('.js-wizard-cancel').css({ display: 'none' });
        };
        this.hasUploaded = false;
        this.container = (0, react_1.createRef)();
        this.wizard = (0, react_1.createRef)();
        this.statusBox = (0, react_1.createRef)();
        this.init = this.init.bind(this);
        this.show = this.show.bind(this);
        this.hide = this.hide.bind(this);
        this.onImportStatusChange = this.onImportStatusChange.bind(this);
    }
    componentDidMount() {
        this.init();
        this.props.socket.on('$trudesk:accounts:import:onStatusChange', this.onImportStatusChange);
    }
    componentWillUnmount() {
        this.props.socket.removeAllListeners('$trudesk:accounts:import:onStatusChange');
    }
    setContentHeight(thisWizard, step) {
        const thisHeight = (0, jquery_1.default)(thisWizard)
            .find('.step-' + step)
            .actual('outerHeight');
        (0, jquery_1.default)(thisWizard)
            .children('.content')
            .velocity({ height: thisHeight }, { duration: 140, easing: [0.215, 0.61, 0.355, 1] });
    }
    reviewRender(addedUsers, updatedUsers) {
        const addedUsersTemplate = [];
        const updatedUsersTemplate = [];
        if (addedUsers === null)
            addedUsers = [];
        if (updatedUsers === null)
            updatedUsers = [];
        for (let i = 0; i < addedUsers.length; i++) {
            addedUsersTemplate.push(addedUsers[i].username +
                ' | action=add username=' +
                addedUsers[i].username +
                ' name=' +
                addedUsers[i].fullname +
                ' email=' +
                addedUsers[i].email +
                ' title=' +
                addedUsers[i].title);
        }
        for (let k = 0; k < updatedUsers.length; k++) {
            updatedUsersTemplate.push(updatedUsers[k].username +
                ' | action=update username=' +
                updatedUsers[k].username +
                ' name=' +
                updatedUsers[k].fullname +
                ' email=' +
                updatedUsers[k].email +
                ' title=' +
                updatedUsers[k].title);
        }
        const sep = [];
        if (addedUsersTemplate.length > 0) {
            sep.push('----------------');
        }
        return (0, lodash_1.union)(addedUsersTemplate, sep, updatedUsersTemplate).join('\r');
    }
    render() {
        const { title, subtitle, cancelButtonText } = this.props;
        return (<div ref={this.container} className='uk-grid uk-margin-small-bottom uk-hidden'>
        <div className='uk-width-1-1'>
          <div className='panel trupanel nopadding no-hover-shadow' style={{ position: 'relative', minHeight: 265 }}>
            <div className='left'>
              <h6 style={{ padding: '10px 0 0 15px', margin: 0, fontSize: 16 }}>{title}</h6>
              <h5 style={{ padding: '0 0 10px 15px', margin: '-2px 0 0 0', fontSize: 12 }} className='uk-text-muted'>
                {subtitle}
              </h5>
            </div>
            <div className='right' style={{ margin: 15 }}>
              <button className='btn md-btn md-btn-warning js-wizard-cancel' onClick={e => this.onCancelClicked(e)}>
                {cancelButtonText}
              </button>
            </div>
            <hr className='nomargin'/>
            <form className='uk-form-stacked' id='wizard_csv_form'>
              <div ref={this.wizard}>
                <h3>File Upload</h3>
                <section>
                  <h2 className='heading-wiz'>
                    File Upload
                    <span className='sub-heading'>Upload csv file containing user data to import.</span>
                  </h2>
                  <hr className='md-hr'/>
                  <div id='upload-drop' className='uk-file-upload'>
                    <p className='uk-text'>Drop file to upload</p>
                    <p className='uk-text-muted uk-text-small uk-margin-small-bottom'>or</p>
                    <button className='uk-form-file md-btn'>
                      choose file
                      <input type='file' id='upload-select'/>
                    </button>
                  </div>

                  <div id='progressbar' className='uk-progress uk-active uk-progress-success uk-hidden'>
                    <div className='uk-progress-bar' style={{ width: 0 }}/>
                  </div>
                </section>
                <h3>Review Uploaded Data</h3>
                <section>
                  <h2 className='heading-wiz'>
                    Review Uploaded Data
                    <span className='sub-heading'>Below is the parsed contents of the uploaded csv file.</span>
                  </h2>
                  <textarea className='review-list' disabled={true}/>
                </section>
                <h3>Import Accounts</h3>
                <section>
                  <h2 className='heading-wiz uk-margin-medium-bottom'>
                    Importing Accounts..
                    <span className='sub-heading'>
                      Please wait while your accounts are imported.
                      <br />
                      <em>Please do not navigate away from this page. Some UI Elements have been disabled.</em>
                    </span>
                  </h2>
                  <div ref={this.statusBox} style={{ width: '100%', height: 300, border: '1px solid #ccc', overflow: 'auto', padding: 10 }}>
                    <ul />
                  </div>
                  <br />
                  <div className='js-csv-progress uk-progress uk-progress-striped uk-active uk-progress-success' style={{
                marginBottom: 0,
                boxShadow: 'inset 0 0 0 1px rgba(0, 0, 0,.06)',
                background: '#f4f4f4'
            }}>
                    <div className='uk-progress-bar' style={{ width: 0 }}/>
                  </div>
                </section>
              </div>
            </form>
          </div>
        </div>
      </div>);
    }
}
StepWizard.propTypes = {
    socket: prop_types_1.default.object.isRequired,
    title: prop_types_1.default.string.isRequired,
    subtitle: prop_types_1.default.string.isRequired,
    cancelButtonText: prop_types_1.default.string,
    onCancelClicked: prop_types_1.default.func
};
StepWizard.defaultProps = {
    cancelButtonText: 'Cancel',
    onCancelClicked: () => { }
};
const mapStateToProps = state => ({
    socket: state.shared.socket
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, {})(StepWizard);
