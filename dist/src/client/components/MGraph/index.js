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
const d3_1 = __importDefault(require("d3"));
const metricsgraphics_1 = __importDefault(require("metricsgraphics"));
const noDataDiv = <div className='no-data-available-text'>No Data Available</div>;
function MGraph(props) {
    const graphRef = (0, react_1.useRef)();
    let graphParams = {};
    (0, react_1.useEffect)(() => {
        if (props.data && graphRef.current && props.data.length > 0) {
            graphRef.current.innerHTML = '';
            graphParams = {
                // chart_type: 'histogram',
                // binCount: 150,
                // brush: 'x',
                full_width: props.fullWidth,
                height: props.height,
                x_accessor: props.x_accessor,
                y_accessor: props.y_accessor,
                y_extended_ticks: props.y_extended_ticks,
                show_tooltips: props.showTooltips,
                aggregate_rollover: props.aggregate_rollover,
                transition_on_update: props.transition_on_update,
                colors: props.colors,
                target: graphRef.current
            };
            if (props.area)
                graphParams.area = [1];
            graphParams.data = metricsgraphics_1.default.convert.date(props.data, 'date');
            metricsgraphics_1.default.data_graphic(graphParams);
        }
    }, [props.data]);
    return (<div>
      {props.data && props.data.length > 0 && <div ref={graphRef}/>}
      {props.data && props.data.length < 1 && noDataDiv}
    </div>);
}
exports.default = MGraph;
MGraph.propTypes = {
    data: prop_types_1.default.arrayOf(prop_types_1.default.object),
    fullWidth: prop_types_1.default.bool,
    height: prop_types_1.default.number,
    area: prop_types_1.default.bool,
    x_accessor: prop_types_1.default.string,
    y_accessor: prop_types_1.default.string,
    y_extended_ticks: prop_types_1.default.bool,
    showTooltips: prop_types_1.default.bool,
    aggregate_rollover: prop_types_1.default.bool,
    transition_on_update: prop_types_1.default.bool,
    colors: prop_types_1.default.arrayOf(prop_types_1.default.string)
};
MGraph.defaultProps = {
    fullWidth: true,
    area: true,
    y_extended_ticks: true,
    showTooltips: false,
    aggregate_rollover: true,
    transition_on_update: false,
    colors: ['#2196f3']
};
