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
 *  Updated:    7/7/19 8:02 PM
 *  Copyright (c) 2019 Trudesk, Inc. All rights reserved.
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
const clsx_1 = __importDefault(require("clsx"));
const jquery_1 = __importDefault(require("jquery"));
const DotLoader = ({ active, animate }) => {
    const loaderRef = (0, react_1.createRef)();
    (0, react_1.useEffect)(() => {
        if (!active && animate) {
            if (loaderRef.current) {
                const $dotLoader = (0, jquery_1.default)(loaderRef.current);
                $dotLoader.animate({ opacity: 0 }, 500, () => {
                    $dotLoader.hide();
                });
            }
        }
    }, [active]);
    return (<div ref={loaderRef} className={(0, clsx_1.default)('loader-wrapper', !active && !animate && 'hide')} style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            height: '100vh',
            width: '100vw',
            zIndex: 99999999
        }}>
      <div className='shadow-wrapper'>
        <svg className='shadow'>
          <defs>
            <radialGradient r='0.5' cy='0.5' cx='0.5' id='bigdotshadow'>
              <stop stopColor='#000000' offset='0'/>
              <stop stopOpacity='0' stopColor='#000000' offset='1'/>
            </radialGradient>
          </defs>
          <ellipse className='shadow' opacity='0.2' ry='6' rx='10' id='svg_1' cy='65' cx='103' strokeLinecap='null' strokeLinejoin='null' strokeWidth='0' stroke='#000000' fill='url(#bigdotshadow)'/>
        </svg>
      </div>
      <div className='test-wrapper'>
        <svg id='t' className='bigdot' style={{ width: 140, height: 75 }} viewBox='0 0 288.9 70.1' preserveAspectRatio='xMidYMid meet'>
          <g id='g' style={{ width: '100%', height: '100%' }}>
            <circle className='s1' cx='35.9' cy='82' r='10'/>
          </g>
        </svg>
      </div>
    </div>);
};
DotLoader.propTypes = {
    active: prop_types_1.default.bool.isRequired,
    animate: prop_types_1.default.bool.isRequired
};
DotLoader.defaultProps = {
    active: false,
    animate: true
};
exports.default = DotLoader;
