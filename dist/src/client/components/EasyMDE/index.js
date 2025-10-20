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
 *  Updated:    2/9/19 1:38 AM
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
const logger_1 = __importDefault(require("../../logger"));
const jquery_1 = __importDefault(require("jquery"));
const react_markdown_1 = __importDefault(require("react-markdown"));
const remark_gfm_1 = __importDefault(require("remark-gfm"));
const rehype_raw_1 = __importDefault(require("rehype-raw"));
const tomarkdown_1 = __importDefault(require("tomarkdown"));
const easymde_1 = __importDefault(require("easymde"));
require("inlineAttachment");
require("inputInlineAttachment");
require("cm4InlineAttachment");
class EasyMDE extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.state = {
            value: '',
            loaded: false
        };
    }
    componentDidMount() {
        this.easymde = new easymde_1.default({
            element: this.element,
            forceSync: true,
            minHeight: this.props.height,
            toolbar: EasyMDE.getMdeToolbarItems(),
            autoDownloadFontAwesome: false,
            status: false,
            spellChecker: false
        });
        this.easymde.codemirror.on('change', () => {
            this.onTextareaChanged(this.easymde.value());
        });
        if (this.easymde && this.props.allowImageUpload) {
            if (!this.props.inlineImageUploadUrl)
                return logger_1.default.error('Invalid inlineImageUploadUrl Prop.');
            const $el = (0, jquery_1.default)(this.element);
            const self = this;
            if (!$el.hasClass('hasInlineUpload')) {
                $el.addClass('hasInlineUpload');
                window.inlineAttachment.editors.codemirror4.attach(this.easymde.codemirror, {
                    onFileUploadResponse: function (xhr) {
                        const result = JSON.parse(xhr.responseText);
                        const filename = result[this.settings.jsonFieldName];
                        if (result && filename) {
                            let newValue;
                            if (typeof this.settings.urlText === 'function') {
                                newValue = this.settings.urlText.call(this, filename, result);
                            }
                            else {
                                newValue = this.settings.urlText.replace(this.filenameTag, filename);
                            }
                            const text = this.editor.getValue().replace(this.lastValue, newValue);
                            this.editor.setValue(text);
                            this.settings.onFileUploaded.call(this, filename);
                        }
                        return false;
                    },
                    onFileUploadError: function (xhr) {
                        const result = xhr.responseText;
                        const text = this.editor.getValue() + ' ' + result;
                        this.editor.setValue(text);
                    },
                    extraHeaders: self.props.inlineImageUploadHeaders,
                    errorText: 'Error uploading file: ',
                    uploadUrl: self.props.inlineImageUploadUrl,
                    jsonFieldName: 'filename',
                    urlText: '![Image]({filename})'
                });
                EasyMDE.attachFileDesc(self.element);
            }
        }
    }
    componentDidUpdate() {
        if (this.easymde && this.easymde.value() !== this.state.value) {
            this.easymde.value(this.state.value);
        }
    }
    componentWillUnmount() {
        if (this.easymde) {
            this.easymde.codemirror.off('change');
            this.easymde = null;
        }
    }
    static getDerivedStateFromProps(nextProps, state) {
        if (typeof nextProps.defaultValue !== 'undefined') {
            if (!state.loaded && nextProps.defaultValue !== state.value)
                return { value: (0, tomarkdown_1.default)(nextProps.defaultValue).replace(/\\n/gi, '\n'), loaded: true };
        }
        return null;
    }
    static attachFileDesc(textarea) {
        const $el = (0, jquery_1.default)(textarea);
        const attachFileDiv = (0, jquery_1.default)('<div></div>');
        attachFileDiv
            .addClass('attachFileDesc')
            .html('<p>Attach images by dragging & dropping or pasting from clipboard.</p>');
        $el.siblings('.CodeMirror').addClass('hasFileDesc');
        $el
            .siblings('.editor-statusbar')
            .addClass('hasFileDesc')
            .prepend(attachFileDiv);
    }
    onTextareaChanged(value) {
        this.setState({
            value
        });
        if (this.props.onChange)
            this.props.onChange(value);
    }
    getEditorText() {
        return this.state.value;
    }
    setEditorText(value) {
        this.setState({
            value: (0, tomarkdown_1.default)(value)
        });
    }
    static getMdeToolbarItems() {
        return [
            {
                name: 'bold',
                action: easymde_1.default.toggleBold,
                className: 'material-icons mi-bold no-ajaxy',
                title: 'Bold'
            },
            {
                name: 'italic',
                action: easymde_1.default.toggleItalic,
                className: 'material-icons mi-italic no-ajaxy',
                title: 'Italic'
            },
            {
                name: 'Title',
                action: easymde_1.default.toggleHeadingSmaller,
                className: 'material-icons mi-title no-ajaxy',
                title: 'Title'
            },
            '|',
            {
                name: 'Code',
                action: easymde_1.default.toggleCodeBlock,
                className: 'material-icons mi-code no-ajaxy',
                title: 'Code'
            },
            {
                name: 'Quote',
                action: easymde_1.default.toggleBlockquote,
                className: 'material-icons mi-quote no-ajaxy',
                title: 'Quote'
            },
            {
                name: 'Generic List',
                action: easymde_1.default.toggleUnorderedList,
                className: 'material-icons mi-list no-ajaxy',
                title: 'Generic List'
            },
            {
                name: 'Numbered List',
                action: easymde_1.default.toggleOrderedList,
                className: 'material-icons mi-numlist no-ajaxy',
                title: 'Numbered List'
            },
            '|',
            {
                name: 'Create Link',
                action: easymde_1.default.drawLink,
                className: 'material-icons mi-link no-ajaxy',
                title: 'Create Link'
            },
            '|',
            {
                name: 'Toggle Preview',
                action: easymde_1.default.togglePreview,
                className: 'material-icons mi-preview no-disable no-mobile no-ajaxy',
                title: 'Toggle Preview'
            }
        ];
    }
    render() {
        setTimeout(() => {
            this.easymde.codemirror.refresh();
        }, 250);
        return (<react_1.Fragment>
        <textarea ref={i => (this.element = i)} value={this.state.value} onChange={e => this.onTextareaChanged(e)}/>
        {this.props.showStatusBar && <div className='editor-statusbar uk-float-left uk-width-1-1'/>}
      </react_1.Fragment>);
    }
}
EasyMDE.propTypes = {
    height: prop_types_1.default.string,
    value: prop_types_1.default.string,
    onChange: prop_types_1.default.func,
    defaultValue: prop_types_1.default.string,
    allowImageUpload: prop_types_1.default.bool,
    inlineImageUploadUrl: prop_types_1.default.string,
    inlineImageUploadHeaders: prop_types_1.default.object,
    showStatusBar: prop_types_1.default.bool.isRequired
};
EasyMDE.defaultProps = {
    height: '150px',
    allowImageUpload: false,
    showStatusBar: true
};
exports.default = EasyMDE;
