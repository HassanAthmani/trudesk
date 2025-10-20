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
const lodash_1 = require("lodash");
const jquery_1 = __importDefault(require("jquery"));
const helpers_1 = __importDefault(require("lib/helpers"));
class SingleSelect extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.value = '';
        if (this.props.defaultValue)
            this.value = this.props.defaultValue;
        this.onSelectChange = this.onSelectChange.bind(this);
    }
    componentDidMount() {
        helpers_1.default.UI.selectize();
        const $select = (0, jquery_1.default)(this.select);
        this.updateSelectizeItems();
        $select.on('change', this.onSelectChange);
        if (this.props.multiple)
            this.value = [];
        if (this.props.defaultValue)
            this.value = this.props.defaultValue;
    }
    componentWillUnmount() {
        const selectize = this.select.selectize;
        if (selectize)
            selectize.destroy();
    }
    onSelectChange(e) {
        if (e.target.value === '') {
            if (this.props.onSelectChange && this.props.multiple)
                this.props.onSelectChange(e, []);
            else
                return;
        }
        if (this.props.multiple)
            this.value = this.select.selectize.items;
        else
            this.value = e.target.value;
        if (this.value && this.props.onSelectChange)
            this.props.onSelectChange(e, this.value);
    }
    componentDidUpdate(prevProps) {
        if (prevProps.defaultValue !== this.props.defaultValue && !this.value)
            this.value = this.props.defaultValue;
        if (prevProps.value !== this.props.value && this.props.value !== this.value)
            this.value = this.props.value;
        this.updateSelectizeItems();
    }
    updateSelectizeItems() {
        if (this.select && this.select.selectize) {
            const self = this;
            // Remove any options that were removed from Items array
            (0, lodash_1.each)(this.select.selectize.options, function (i) {
                const indexOfOption = (0, lodash_1.findIndex)(self.props.items, o => {
                    return i.value === o.value;
                });
                if (indexOfOption === -1) {
                    self.select.selectize.removeOption(i.value, true);
                }
            });
            // Populate Options & Add existing selected values
            this.select.selectize.addOption(this.props.items);
            this.select.selectize.refreshOptions(false);
            this.select.selectize.addItem(this.value, true);
            // Force an update of each item from items prop
            (0, lodash_1.each)(this.props.items, function (i) {
                self.select.selectize.updateOption(i.value, i);
            });
            this.props.disabled ? this.select.selectize.disable() : this.select.selectize.enable();
        }
    }
    render() {
        let width = '100%';
        if (this.props.width)
            width = this.props.width;
        const value = this.props.multiple && !(0, lodash_1.isArray)(this.value) ? [this.value] : this.value;
        return (<div className={'uk-clearfix'}>
        <div className='uk-width-1-1 uk-float-right' style={{ paddingRight: '10px', width: width }}>
          <select className='selectize' ref={select => {
                this.select = select;
            }} data-md-selectize-inline data-md-selectize-notextbox={this.props.showTextbox ? 'false' : 'true'} value={value} onChange={() => { }} disabled={this.props.disabled} data-md-selectize-bottom='true' multiple={this.props.multiple} data-md-selectize-top-offset='-32'/>
        </div>
      </div>);
    }
}
SingleSelect.propTypes = {
    width: prop_types_1.default.string,
    items: prop_types_1.default.arrayOf(prop_types_1.default.object).isRequired,
    multiple: prop_types_1.default.bool,
    showTextbox: prop_types_1.default.bool,
    defaultValue: prop_types_1.default.string,
    value: prop_types_1.default.string,
    disabled: prop_types_1.default.oneOfType([prop_types_1.default.string, prop_types_1.default.bool]),
    onSelectChange: prop_types_1.default.func
};
SingleSelect.defaultProps = {
    showTextbox: true,
    disabled: false,
    multiple: false
};
exports.default = SingleSelect;
