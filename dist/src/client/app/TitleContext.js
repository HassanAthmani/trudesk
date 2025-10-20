"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setTitle = void 0;
const react_1 = require("react");
const memory = { title: '' };
const setTitle = title => {
    memory.title = title;
    return memory.title;
};
exports.setTitle = setTitle;
const TitleContext = (0, react_1.createContext)({
    title: memory.title,
    setTitle: () => { }
});
exports.default = TitleContext;
