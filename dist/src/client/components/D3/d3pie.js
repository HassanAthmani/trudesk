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
const prop_types_1 = __importDefault(require("prop-types"));
const lodash_1 = require("lodash");
const d3 = __importStar(require("vendor/d3/d3.min"));
require("d3pie");
const c3 = __importStar(require("c3"));
function D3Pie(props) {
    const pieChart = (0, react_1.useRef)();
    let mappedColors = [];
    (0, react_1.useEffect)(() => {
        if (pieChart.current) {
            mappedColors = (0, lodash_1.shuffle)(props.colors);
            mappedColors = (0, lodash_1.zipObject)((0, lodash_1.map)(props.data, v => v[0]), mappedColors);
            c3.generate({
                bindto: d3.select(pieChart.current),
                size: {
                    height: props.size
                },
                data: {
                    columns: props.data,
                    type: props.type,
                    colors: mappedColors,
                    empty: { label: { text: props.emptyLabel } }
                },
                donut: {
                    label: {
                        format: () => ''
                    }
                }
            });
        }
    }, [pieChart.current, props.data]);
    return (<div>
      <div ref={pieChart}></div>
    </div>);
}
exports.default = D3Pie;
D3Pie.propTypes = {
    data: prop_types_1.default.array.isRequired,
    type: prop_types_1.default.string,
    size: prop_types_1.default.number,
    emptyLabel: prop_types_1.default.string,
    colors: prop_types_1.default.arrayOf(prop_types_1.default.string)
};
D3Pie.defaultProps = {
    data: [],
    type: 'pie',
    size: 200,
    emptyLabel: 'No Data Available',
    colors: [
        '#e74c3c',
        '#3498db',
        '#9b59b6',
        '#34495e',
        '#1abc9c',
        '#2ecc71',
        '#03A9F4',
        '#00BCD4',
        '#009688',
        '#4CAF50',
        '#FF5722',
        '#CDDC39',
        '#FFC107',
        '#00E5FF',
        '#E040FB',
        '#607D8B'
    ]
};
