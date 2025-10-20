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
const react_grid_layout_1 = require("react-grid-layout");
const react_sizeme_1 = require("react-sizeme");
const TruCard_1 = __importDefault(require("components/TruCard"));
const prop_types_1 = __importDefault(require("prop-types"));
const helpers_1 = __importDefault(require("lib/helpers"));
const initialLayouts = {
    lg: [
        { i: 'card-tickets-completed', x: 4, y: 0, w: 4, h: 1 },
        { i: 'card-avg-response-time', x: 8, y: 0, w: 4, h: 1 }
    ]
};
function RGrid({ size: { width, height } }) {
    window.onresize = function () {
        console.log(height);
    };
    (0, react_1.useEffect)(() => {
        helpers_1.default.resizeFullHeight();
    }, []);
    const layouts = {
        lg: [
            { i: 'a', x: 0, y: 0, w: 1, h: 2 },
            { i: 'b', x: 1, y: 0, w: 3, h: 2 },
            { i: 'c', x: 4, y: 0, w: 1, h: 2 },
            { i: 'd', x: 0, y: 2, w: 2, h: 2 }
        ]
    };
    return (<react_grid_layout_1.Responsive className='uk-height-1-1' layouts={initialLayouts} breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }} cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }} rowHeight={85} width={width} compactType={null}>
      <div key='card-total-tickets' data-grid={{ x: 0, y: 0, w: 4, h: 1, static: true }}>
        <Widget id='card-total-tickets' backgroundColor='#867ae9'/>
      </div>
      <div key='card-tickets-completed'>
        <Widget id='b' backgroundColor='#fff5ab'/>
      </div>
      <div key='card-avg-response-time'>
        <Widget id='c' backgroundColor='#ffcead'/>
      </div>
      <div key='d'>
        <Widget id='d' backgroundColor='#c449c2'/>
      </div>
    </react_grid_layout_1.Responsive>);
}
RGrid.propTypes = {
    size: prop_types_1.default.object.isRequired
};
function Widget({ id, backgroundColor }) {
    // return <div style={{ backgroundColor }}>{id}</div>
    return <TruCard_1.default header={null} content={<div>Testing {id}</div>} fullSize={true}/>;
}
exports.default = (0, react_sizeme_1.withSize)({ refreshMode: 'debounce', refreshRate: 60, monitorHeight: true })(RGrid);
