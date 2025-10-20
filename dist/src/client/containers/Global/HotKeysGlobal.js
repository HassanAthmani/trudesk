"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const prop_types_1 = __importDefault(require("prop-types"));
const react_redux_1 = require("react-redux");
const react_hot_keys_1 = __importDefault(require("react-hot-keys"));
class HotKeysGlobal extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.keyList = ['g+d', 'g+t', 'shift+/'];
    }
    onKeyDown(keyName, e, handle) {
        // Route Change
        if (keyName === 'g+d')
            History.pushState(null, null, '/dashboard');
        if (keyName === 'g+t')
            History.pushState(null, null, '/tickets/active');
        if (keyName === 'ctrl+g')
            console.log('split key');
        // Help
        if (keyName === 'shift+/')
            console.log('Show shortcut help');
    }
    render() {
        const hasKeyboardShortcutEnabled = this.props.sessionUser
            ? this.props.sessionUser.preferences.keyboardShortcuts
            : true;
        return (<>
        {hasKeyboardShortcutEnabled && (<react_hot_keys_1.default keyName={this.keyList.join(',')} onKeyDown={this.onKeyDown.bind(this)}/>)}
      </>);
    }
}
HotKeysGlobal.propTypes = {
    sessionUser: prop_types_1.default.object
};
const mapStateToProps = state => ({
    sessionUser: state.shared.sessionUser
});
exports.default = (0, react_redux_1.connect)(mapStateToProps, {})(HotKeysGlobal);
