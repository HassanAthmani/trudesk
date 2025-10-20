"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const common_1 = require("actions/common");
const helpers_1 = __importDefault(require("lib/helpers"));
const PageContent_1 = __importDefault(require("components/PageContent"));
const clsx_1 = __importDefault(require("clsx"));
const PageTitle_1 = __importDefault(require("components/PageTitle"));
const SpinLoader_1 = __importDefault(require("components/SpinLoader"));
const react_helmet_async_1 = require("react-helmet-async");
const TitleContext_1 = __importDefault(require("app/TitleContext"));
class AboutContainer extends react_1.default.Component {
    componentDidMount() {
        this.props.fetchReleases();
        this.props.fetchAboutStats();
        helpers_1.default.setupScrollers();
        helpers_1.default.UI.waves();
    }
    // eslint-disable-next-line no-unused-vars,@typescript-eslint/no-unused-vars
    componentDidUpdate(prevProps, prevState, snapshot) {
        helpers_1.default.resizeAll();
    }
    render() {
        return (<>
        <TitleContext_1.default.Consumer>
          {({ title }) => (<react_helmet_async_1.Helmet>
              <title>{title} About</title>
            </react_helmet_async_1.Helmet>)}
        </TitleContext_1.default.Consumer>
        <PageContent_1.default extraClass={(0, clsx_1.default)('bt', 'about-section')} padding={0} paddingBottom={50}>
          <PageTitle_1.default title={'About'} shadow={false}/>
          <section style={{ margin: '15px 25px' }}>
            <div className={'mt-5 banner'} style={{
                width: '100%',
                display: 'flex',
                padding: '15px',
                background: 'var(--tertiaryfade25)',
                border: '1px solid var(--tertiary)',
                borderRadius: 5,
                alignItems: 'center'
            }}>
              <i className='material-icons' style={{ marginRight: 10 }}>
                info
              </i>
              <span style={{ fontSize: '1.1rem', flexGrow: 1 }}>
                This is BETA software. Some features may be broken and/or unstable. Please report any issues to Github!!
              </span>
              <a href='https://github.com/polonel/trudesk/issues' target={'_blank'} rel={'noreferrer noopener'} style={{ fontSize: '1.1rem', color: 'var(--primary)' }}>
                Github ➜
              </a>
            </div>
          </section>
          <section>
            <dl>
              <div>
                <dt>Version</dt>
                <dd>
                  <span>
                    <code>{this.props.aboutState.stats.get('version') || 'unknown'}</code>
                    <code>CE</code>
                    <a href='https://github.com/polonel/trudesk/releases' className={'up-to-date'} target={'_blank'} rel={'noreferrer noopener'}>
                      <span>Up to Date</span>
                    </a>
                  </span>
                </dd>
              </div>
            </dl>

            <dl>
              <div>
                <dt>Release Channel</dt>
                <dd>
                  <span>
                    <code>stable</code>
                  </span>
                </dd>
              </div>
            </dl>

            <dl>
              <div>
                <dt>Total Tickets</dt>
                <dd>
                  <span className={'text'}>
                    {helpers_1.default.formatNumberWithCommas(this.props.aboutState.stats.get('ticketCount')) || 0}
                  </span>
                </dd>
              </div>
            </dl>
            <dl>
              <div>
                <dt>Total Agents</dt>
                <dd>
                  <span className={'text'}>
                    {helpers_1.default.formatNumberWithCommas(this.props.aboutState.stats.get('agentCount')) || 0}
                  </span>
                </dd>
              </div>
            </dl>
            <dl>
              <div>
                <dt>Total Requesters</dt>
                <dd>
                  <span className={'text'}>
                    {helpers_1.default.formatNumberWithCommas(this.props.aboutState.stats.get('requesterCount')) || 0}
                  </span>
                </dd>
              </div>
            </dl>
          </section>

          <PageTitle_1.default title={'Getting Support'} extraClasses={'mt-50'}/>
          <section>
            <dl>
              <div>
                <dt>Documentation</dt>
                <dd>
                  <span className={'text'}>
                    <a href='https://docs.trudesk.io/v1.2' target={'_blank'} rel={'noreferrer noopener'}>
                      https://docs.trudesk.io/v1.2
                    </a>
                  </span>
                </dd>
              </div>
            </dl>
            <dl>
              <div>
                <dt>Github Issues</dt>
                <dd>
                  <span className={'text'}>
                    <a href='https://github.com/polonel/trudesk/issues' target={'_blank'} rel={'noreferrer noopener'}>
                      https://github.com/polonel/trudesk/issues
                    </a>
                  </span>
                </dd>
              </div>
            </dl>
          </section>

          <PageTitle_1.default title={'Support Trudesk'} extraClasses={'mt-50'}/>
          <section>
            <dl>
              <div>
                <dt>Help pay for a cup of coffee</dt>
                <dd>
                  <span className={'text'}>
                    <a href='https://github.com/sponsors/polonel' target={'_blank'} rel={'noreferrer noopener'}>
                      https://github.com/sponsors/polonel
                    </a>
                  </span>
                </dd>
              </div>
            </dl>
          </section>

          <PageTitle_1.default title={'Releases'} extraClasses={'mt-50'}/>
          <section className={'releases'}>
            {this.props.releases.loading && (<div style={{
                    display: 'flex',
                    width: '100%',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative'
                }}>
                <SpinLoader_1.default active={true} style={{ top: 50 }}/>
              </div>)}
            {!this.props.releases.loading &&
                this.props.releases.data.map(release => (<div key={release.get('id')}>
                  <div className={'release-item'}>
                    <div className={'release-text'}>
                      <span>
                        <span>{release.get('duration_format')}</span>
                        {release.get('name')}
                      </span>
                    </div>
                    <button className={'md-btn md-btn-primary md-btn-wave'} onClick={() => {
                        this.props.showModal('VIEW_CHANGELOG', {
                            content: release.get('body'),
                            link: release.get('html_url')
                        });
                    }}>
                      <i className={'material-icons'}>assignment</i>
                      View Changelog
                    </button>
                  </div>
                </div>))}
          </section>
        </PageContent_1.default>
      </>);
    }
}
AboutContainer.propTypes = {
    showModal: prop_types_1.default.func.isRequired,
    hideModal: prop_types_1.default.func.isRequired,
    fetchReleases: prop_types_1.default.func.isRequired,
    fetchAboutStats: prop_types_1.default.func.isRequired,
    viewdata: prop_types_1.default.object.isRequired,
    releases: prop_types_1.default.object.isRequired,
    aboutState: prop_types_1.default.object.isRequired
};
const mapStateToProps = state => ({
    viewdata: state.common.viewdata,
    releases: state.releases,
    aboutState: state.aboutState
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { fetchAboutStats: common_1.fetchAboutStats, fetchReleases: common_1.fetchReleases, showModal: common_1.showModal, hideModal: common_1.hideModal })(AboutContainer);
