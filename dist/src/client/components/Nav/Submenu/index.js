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
const react_router_dom_1 = require("react-router-dom");
const clsx_1 = __importDefault(require("clsx"));
const isArray_1 = __importDefault(require("lodash/isArray"));
const jquery_1 = __importDefault(require("jquery"));
const helpers_1 = __importDefault(require("lib/helpers"));
const SubmenuWithNavigate = props => {
    const navigate = (0, react_router_dom_1.useNavigate)();
    return <Submenu navigate={navigate} {...props}/>;
};
class Submenu extends react_1.Component {
    constructor(props) {
        super(props);
        this.buildFloatingMenu = this.buildFloatingMenu.bind(this);
    }
    componentDidMount() {
        this.buildFloatingMenu(this.props.id, this.props.title);
    }
    componentDidUpdate() {
        this.buildFloatingMenu(this.props.id, this.props.title);
    }
    shouldComponentUpdate(nextProps) {
        return this.props.children !== nextProps.children;
    }
    buildFloatingMenu(navId, title) {
        const self = this;
        if (this.props.children) {
            const $sideBarToRight = (0, jquery_1.default)('.sidebar-to-right');
            $sideBarToRight.find('#side-nav-sub-' + navId).remove();
            const ul = (0, jquery_1.default)('<ul id="side-nav-sub-' + this.props.id + '" class="side-nav-sub side-nav-floating"></ul>');
            let li = null;
            if (!(0, isArray_1.default)(this.props.children)) {
                const child = this.props.children;
                if (child.type && child.type.name === 'NavSeparator')
                    return;
                li = (0, jquery_1.default)(`<li class="${child.props.active && 'active'}"></li>`);
                const anchor = (0, jquery_1.default)('<a href="#"></a>');
                anchor.click(function (e) {
                    e.preventDefault();
                    self.props.navigate(child.props.href);
                });
                anchor.append(`<span>${child.props.text}</span>`);
                li.append(anchor);
                ul.append(li);
            }
            else {
                if (title) {
                    li = (0, jquery_1.default)(`<li class='uk-nav-header'>${title}</li>`);
                    ul.append(li);
                    ul.append('<hr />');
                }
                for (let i = 0; i < this.props.children.length; i++) {
                    if (!this.props.children[i] || !this.props.children[i].type)
                        continue;
                    const child = this.props.children[i];
                    if (child.type.name === 'NavSeparator')
                        ul.append('<hr />');
                    else {
                        if (child.props.hasSeparator)
                            ul.append('<hr />');
                        li = (0, jquery_1.default)(`<li class="${child.props.active && 'active'}"></li>`);
                        const anchor = (0, jquery_1.default)(`<a href="#"></a>`);
                        anchor.click(function (e) {
                            e.preventDefault();
                            self.props.navigate(`${child.props.href}`);
                        });
                        anchor.append(`<span>${child.props.text}</span>`);
                        li.append(anchor);
                        ul.append(li);
                    }
                }
            }
            $sideBarToRight.append(ul);
            helpers_1.default.UI.setupSidebarTether();
        }
    }
    render() {
        const { sidebarOpen, subMenuOpen } = this.props;
        return (<ul id={'side-nav-accordion-' + this.props.id} className={(0, clsx_1.default)('side-nav-sub', 'side-nav-accordion', sidebarOpen && subMenuOpen && 'subMenuOpen')}>
        {this.props.children}
      </ul>);
    }
}
Submenu.propTypes = {
    id: prop_types_1.default.string.isRequired,
    title: prop_types_1.default.oneOfType([prop_types_1.default.string, prop_types_1.default.bool]),
    subMenuOpen: prop_types_1.default.bool,
    sidebarOpen: prop_types_1.default.bool,
    children: prop_types_1.default.oneOfType([prop_types_1.default.arrayOf(prop_types_1.default.node), prop_types_1.default.node]).isRequired,
    navigate: prop_types_1.default.func.isRequired
};
exports.default = SubmenuWithNavigate;
