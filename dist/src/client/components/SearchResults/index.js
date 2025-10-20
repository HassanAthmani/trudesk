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
 *  Updated:    4/16/19 11:48 PM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const sanitize_html_1 = __importDefault(require("sanitize-html"));
const search_1 = require("actions/search");
const jquery_1 = __importDefault(require("jquery"));
const helpers_1 = __importDefault(require("lib/helpers"));
class SearchResults extends react_1.default.Component {
    componentDidMount() {
        helpers_1.default.UI.setupDataTethers();
        (0, jquery_1.default)(document).on('mousedown', SearchResults.documentMouseEvent);
    }
    componentDidUpdate() { }
    componentWillUnmount() {
        SearchResults.toggleAnimation(true, false);
        (0, jquery_1.default)(document).off('mousedown', SearchResults.documentMouseEvent);
    }
    static documentMouseEvent(event) {
        const $target = (0, jquery_1.default)(event.target);
        const isInContainer = $target.parents('.search-results-container').length > 0;
        if (isInContainer)
            return false;
        SearchResults.toggleAnimation(true, false);
    }
    static toggleAnimation(forceState, state) {
        const animateItems = (0, jquery_1.default)('.search-results-container');
        const docElemStyle = document.documentElement.style;
        const transitionProp = typeof docElemStyle.transition === 'string' ? 'transition' : 'WebkitTransition';
        for (let i = 0; i < animateItems.length; i++) {
            const item = animateItems[i];
            item.style[transitionProp + 'Delay'] = i * 50 + 'ms';
            if (forceState) {
                if (state) {
                    item.classList.remove('hide');
                    item.classList.add('is-in');
                }
                else {
                    item.classList.add('hide');
                    item.classList.remove('is-in');
                }
            }
            else {
                item.classList.toggle('hide');
                item.classList.toggle('is-in');
            }
        }
    }
    onSearchItemClick(e) {
        e.preventDefault();
        SearchResults.toggleAnimation(true, false);
        const href = e.currentTarget.getAttribute('href');
        History.pushState(null, null, href);
        this.props.unloadSearchResults();
    }
    render() {
        const { target, searchResults, error } = this.props;
        return (<div className={'search-results-container animate-in'} data-tether={`{target: '${target}', pos: 'top right', targetAttachment: 'bottom right', offset: '0 8px'}`}>
        {error && <h4 className={'uk-width-1-1 uk-text-center text-light mt-15 text-danger'}>{error.error}</h4>}
        {!searchResults ||
                (searchResults.size < 1 && <h4 className={'uk-width-1-1 uk-text-center text-light mt-15'}>No Results</h4>)}
        <ul className={'search-results-list'}>
          {searchResults &&
                searchResults.map(item => {
                    const doc = item.get('_source');
                    return (<li key={item.get('_id')} className={`search-results-item status-${doc.get('status')}`}>
                  <a href={`/tickets/${doc.get('uid')}`} onClick={e => this.onSearchItemClick(e)}>
                    <span className='priority' style={{ background: `${doc.getIn(['priority', 'htmlColor'])}` }}/>
                    <span className='uid'>{doc.get('uid')}</span>
                    <span className='subject'>{doc.get('subject')}</span>
                    <span className='issue'>{(0, sanitize_html_1.default)(doc.get('issue'), { allowedTags: [] })}</span>
                  </a>
                </li>);
                })}
        </ul>
      </div>);
    }
}
SearchResults.propTypes = {
    target: prop_types_1.default.string.isRequired,
    searchResults: prop_types_1.default.object.isRequired,
    error: prop_types_1.default.object,
    unloadSearchResults: prop_types_1.default.func.isRequired
};
const mapStateToProps = state => ({
    searchResults: state.searchState.results,
    error: state.searchState.error
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, { unloadSearchResults: search_1.unloadSearchResults }, null, { forwardRef: true })(SearchResults);
