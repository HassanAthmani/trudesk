"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getReleases = exports.setReleases = void 0;
let releases_memory = [];
const setReleases = (releases) => (releases_memory = releases);
exports.setReleases = setReleases;
const getReleases = () => releases_memory;
exports.getReleases = getReleases;
