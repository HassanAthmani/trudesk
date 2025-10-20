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
 *  Updated:    2/24/19 2:05 AM
 *  Copyright (c) 2014-2019. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const lodash_1 = require("lodash");
const jquery_1 = __importDefault(require("jquery"));
const helpers_1 = __importDefault(require("lib/helpers"));
class MultiSelect extends react_1.default.Component {
    componentDidMount() {
        const $select = (0, jquery_1.default)(this.select);
        helpers_1.default.UI.multiSelect({
            afterSelect: this.props.onChange,
            afterDeselect: this.props.onChange
        });
        if (this.props.initialSelected) {
            $select.multiSelect('select', this.props.initialSelected);
            $select.multiSelect('refresh');
        }
        if (this.props.disabled) {
            $select.attr('disabled', 'disabled');
            $select.multiSelect('refresh');
        }
    }
    componentDidUpdate(prevProps) {
        const $select = (0, jquery_1.default)(this.select);
        if (!helpers_1.default.arrayIsEqual(prevProps.items, this.props.items)) {
            $select.empty().multiSelect('refresh');
            (0, lodash_1.each)(this.props.items, i => {
                $select.append(`<option value='${i.value}'>${i.text}</option>`);
            });
            $select.attr('disabled', false);
            $select.multiSelect('refresh');
            if (this.props.initialSelected) {
                $select.multiSelect('select', this.props.initialSelected);
                $select.multiSelect('refresh');
            }
        }
        else {
            if (prevProps.initialSelected !== this.props.initialSelected) {
                $select.multiSelect('select', this.props.initialSelected);
                $select.multiSelect('refresh');
            }
        }
        $select.attr('disabled', this.props.disabled);
        $select.multiSelect('refresh');
    }
    getSelected() {
        const $select = (0, jquery_1.default)(this.select);
        if (!$select)
            return [];
        return $select.val();
    }
    selectAll() {
        const $select = (0, jquery_1.default)(this.select);
        if ($select) {
            if (this.props.items && this.props.items.length > 0) {
                $select.multiSelect('select_all');
                $select.multiSelect('refresh');
            }
        }
    }
    deselectAll() {
        const $select = (0, jquery_1.default)(this.select);
        if ($select) {
            if (this.props.items && this.props.items.length > 0) {
                $select.multiSelect('deselect_all');
                $select.multiSelect('refresh');
            }
        }
    }
    render() {
        const { id, items } = this.props;
        return (<select id={id} multiple={'multiple'} className={'multiselect'} ref={r => (this.select = r)}>
        {items &&
                items.map((item, i) => {
                    return (<option key={i} value={item.value}>
                {item.text}
              </option>);
                })}
      </select>);
    }
}
MultiSelect.propTypes = {
    id: prop_types_1.default.string,
    items: prop_types_1.default.array.isRequired,
    initialSelected: prop_types_1.default.array,
    onChange: prop_types_1.default.func.isRequired,
    disabled: prop_types_1.default.bool
};
exports.default = MultiSelect;
