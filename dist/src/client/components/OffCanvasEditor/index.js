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
 *  Updated:    6/22/19 8:43 PM
 *  Copyright (c) 2014-2019 Trudesk, Inc. All rights reserved.
 */
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const mobx_1 = require("mobx");
const mobx_react_1 = require("mobx-react");
const EasyMDE_1 = __importDefault(require("components/EasyMDE"));
const jquery_1 = __importDefault(require("jquery"));
require("jquery_custom");
const helpers_1 = __importDefault(require("lib/helpers"));
let OffCanvasEditor = class OffCanvasEditor extends react_1.default.Component {
    constructor(props) {
        super(props);
        this.mdeText = '';
        this.subjectText = '';
        this.showSubject = true;
        this.onPrimaryClick = null;
        (0, mobx_1.makeObservable)(this);
        this.primaryClick = this.primaryClick.bind(this);
    }
    componentDidMount() {
        helpers_1.default.UI.inputs();
        (0, jquery_1.default)('.off-canvas-bottom').DivResizer({});
        this.showSubject = this.props.showSubject;
    }
    componentDidUpdate() {
        helpers_1.default.UI.reRenderInputs();
    }
    primaryClick() {
        const data = {
            subjectText: this.subjectText,
            text: this.mdeText
        };
        if (this.onPrimaryClick)
            this.onPrimaryClick(data);
        this.closeEditorWindow();
    }
    openEditorWindow(data) {
        this.subjectText = data.subject || '';
        this.mdeText = data.text || '';
        this.editor.setEditorText(this.mdeText);
        this.showSubject = data.showSubject !== undefined ? data.showSubject : true;
        this.onPrimaryClick = data.onPrimaryClick || null;
        (0, jquery_1.default)(this.editorWindow)
            .removeClass('closed')
            .addClass('open');
    }
    closeEditorWindow(e) {
        if (e)
            e.preventDefault();
        (0, jquery_1.default)(this.editorWindow)
            .removeClass('open')
            .addClass('closed');
    }
    render() {
        return (<div className='off-canvas-bottom closed' ref={r => (this.editorWindow = r)}>
        <div className='edit-window-wrapper'>
          {this.showSubject && (<div className='edit-subject-wrap'>
              <label htmlFor='edit-subject-input'>Subject</label>
              <input id='edit-subject-input' className='md-input mb-10' value={this.subjectText} onChange={e => (this.subjectText = e.target.value)}/>
            </div>)}
          <div className='editor-container'>
            <div className='editor'>
              <div className='code-mirror-wrap'>
                <EasyMDE_1.default showStatusBar={false} defaultValue={this.mdeText} value={this.mdeText} onChange={val => (this.mdeText = val)} ref={r => (this.editor = r)} allowImageUpload={this.props.allowUploads} inlineImageUploadUrl={this.props.uploadURL}/>
              </div>
            </div>
          </div>

          <div className='action-panel'>
            <div className='left-buttons'>
              <button className='save-btn uk-button uk-button-accent mr-5' onClick={this.primaryClick}>
                {this.props.primaryLabel}
              </button>
              <button className='uk-button uk-button-cancel' onClick={e => this.closeEditorWindow(e)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>);
    }
};
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], OffCanvasEditor.prototype, "mdeText", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], OffCanvasEditor.prototype, "subjectText", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], OffCanvasEditor.prototype, "showSubject", void 0);
__decorate([
    mobx_1.observable,
    __metadata("design:type", Object)
], OffCanvasEditor.prototype, "onPrimaryClick", void 0);
OffCanvasEditor = __decorate([
    mobx_react_1.observer,
    __metadata("design:paramtypes", [Object])
], OffCanvasEditor);
OffCanvasEditor.propTypes = {
    showSubject: prop_types_1.default.bool,
    primaryLabel: prop_types_1.default.string.isRequired,
    onPrimaryClick: prop_types_1.default.func,
    closeLabel: prop_types_1.default.string,
    allowUploads: prop_types_1.default.bool,
    uploadURL: prop_types_1.default.string
};
OffCanvasEditor.defaultProps = {
    showSubject: true,
    closeLabel: 'Cancel',
    allowUploads: false
};
exports.default = OffCanvasEditor;
