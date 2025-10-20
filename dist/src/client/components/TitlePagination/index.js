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
 *  Updated:    4/3/19 12:51 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_router_dom_1 = require("react-router-dom");
class TitlePagination extends react_1.default.Component {
    static formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }
    static calcStartEnd(page, limit) {
        page = Number(page);
        limit = Number(limit);
        const start = page === 0 ? '1' : page * limit;
        const end = page === 0 ? limit : page * limit + limit;
        return { start, end };
    }
    componentDidMount() { }
    componentDidUpdate() {
        // $(this.parent).ajaxify()
    }
    render() {
        const { limit, total, prevEnabled, nextEnabled, currentPage, prevPage, nextPage, type, filter } = this.props;
        const link = page => {
            if (!type)
                return '#';
            if (type.toLowerCase() === 'filter') {
                return `${filter.raw}&page=${page}`;
            }
            else {
                return `/tickets/${type}/page/${page}/`;
            }
        };
        const startEnd = TitlePagination.calcStartEnd(currentPage, limit);
        return (<div className={'pagination uk-float-left uk-clearfix'} ref={r => (this.parent = r)}>
        <span className={'pagination-info'}>
          {TitlePagination.formatNumber(startEnd.start)} - {TitlePagination.formatNumber(startEnd.end)} of{' '}
          {TitlePagination.formatNumber(total)}
        </span>
        <ul className={'button-group'}>
          <li className='pagination'>
            <react_router_dom_1.Link to={prevEnabled ? link(prevPage) : '#'} title={'Previous Page'} className={'btn md-btn-wave-light' + (!prevEnabled ? ' no-ajaxy' : '')}>
              <i className='fa-solid fa-large fa-chevron-left'></i>
            </react_router_dom_1.Link>
          </li>
          <li className='pagination'>
            <react_router_dom_1.Link to={nextEnabled ? link(nextPage) : '#'} title={'Next Page'} className={'btn md-btn-wave-light' + (!nextEnabled ? ' no-ajaxy' : '')}>
              <i className='fa-solid fa-large fa-chevron-right'/>
            </react_router_dom_1.Link>
          </li>
        </ul>
      </div>);
    }
}
TitlePagination.propTypes = {
    limit: prop_types_1.default.number,
    total: prop_types_1.default.string,
    type: prop_types_1.default.string,
    filter: prop_types_1.default.object,
    prevEnabled: prop_types_1.default.bool.isRequired,
    nextEnabled: prop_types_1.default.bool.isRequired,
    currentPage: prop_types_1.default.string,
    prevPage: prop_types_1.default.number,
    nextPage: prop_types_1.default.number
};
TitlePagination.defaultProps = {
    limit: 50,
    prevPage: 0,
    nextPage: 1
};
exports.default = TitlePagination;
