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
const install_helpers_1 = __importDefault(require("../install-helpers"));
const animejs_1 = __importDefault(require("animejs"));
const Slides = (0, react_1.forwardRef)(({ children }, ref) => {
    const [activeSlide, setActiveSlide] = (0, react_1.useState)(0);
    (0, react_1.useEffect)(() => {
        install_helpers_1.default.UI.inputs();
        const slides = document.querySelectorAll('.slides > .slide');
        let idx = 0;
        slides.forEach(slide => {
            slide.dataset.slide = idx;
            slide.classList.add('slide-' + idx);
            if (idx === 0)
                slide.classList.add('activeSlide');
            // else slide.classList.add('hide')
            idx++;
        });
    }, []);
    (0, react_1.useImperativeHandle)(ref, () => ({
        advanceSlides,
        showSlideWithId
    }));
    const transitionSlide = (active, next) => {
        (0, animejs_1.default)({
            targets: active,
            opacity: [1, 0],
            duration: 300,
            easing: 'easeOutExpo',
            complete: () => {
                active.classList.remove('activeSlide');
                active.classList.add('hide');
                next.classList.remove('hide');
                (0, animejs_1.default)({
                    targets: next,
                    opacity: [0, 1],
                    duration: 300,
                    easing: 'easeOutExpo',
                    complete: () => {
                        next.classList.add('activeSlide');
                    }
                });
            }
        });
    };
    const advanceSlides = () => {
        const slides = document.querySelectorAll('.slides > .slide');
        if (activeSlide < slides.length - 1) {
            const aSlide = slides[activeSlide];
            const nSlide = document.querySelector('.slides > .slide-' + (activeSlide + 1));
            setActiveSlide(activeSlide + 1);
            transitionSlide(aSlide, nSlide);
        }
    };
    const showSlideWithId = id => {
        const nextSlide = document.querySelector('.slides > .slide#' + id);
        const activeSlide = document.querySelector('.slides > .slide.activeSlide');
        setActiveSlide(parseInt(nextSlide.dataset.slide));
        transitionSlide(activeSlide, nextSlide);
    };
    return <div className={'slides'}>{children}</div>;
});
Slides.propTypes = {
    children: prop_types_1.default.any
};
Slides.displayName = 'Slides';
exports.default = Slides;
