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
 *  Updated:    8/6/22 9:57 PM
 *  Copyright (c) 2022 Trudesk, Inc. All rights reserved.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const color_1 = __importDefault(require("color"));
function automaticTextColor(bgColor, primary, muted) {
    if ((0, color_1.default)(bgColor).isLight()) {
        if (muted)
            return '#757575';
        return (0, color_1.default)(primary)
            .lighten(0.08)
            .hex()
            .toString();
    }
    else {
        if (muted) {
            return (0, color_1.default)(primary)
                .fade(0.4)
                .toString();
        }
        return '#f7f8fa';
    }
}
function automaticLinkColor(bgColor, tertiary) {
    if ((0, color_1.default)(bgColor).isLight() && (0, color_1.default)(tertiary).isLight())
        return (0, color_1.default)(tertiary)
            .darken(0.3)
            .hex()
            .toString();
    return (0, color_1.default)(tertiary)
        .lighten(0.1)
        .hex()
        .toString();
}
const setTheme = colorScheme => {
    if (!colorScheme)
        return;
    const html = document.getElementsByTagName('html')[0];
    if (!html)
        return;
    const headerBg = colorScheme.headerBG;
    const headerPrimary = colorScheme.headerPrimary;
    const primary = colorScheme.primary;
    const secondary = colorScheme.secondary;
    const tertiary = colorScheme.tertiary;
    const quaternary = colorScheme.quaternary;
    const tertiaryTextColor = automaticTextColor(tertiary, primary);
    const tertiaryFade = (0, color_1.default)(tertiary)
        .fade(0.15)
        .toString();
    const tertiaryFade25 = (0, color_1.default)(tertiary)
        .fade(0.75)
        .toString();
    const tertiaryLight5 = (0, color_1.default)(tertiary)
        .lighten(0.05)
        .hex()
        .toString();
    const tertiaryDark10 = (0, color_1.default)(tertiary)
        .darken(0.1)
        .hex()
        .toString();
    const sidebarText = (0, color_1.default)(quaternary).isDark() ? '#f7f8fa' : primary;
    const sidebarItemHover = ((0, color_1.default)(quaternary).isDark() ? (0, color_1.default)(quaternary).lighten(0.2) : (0, color_1.default)(quaternary).darken(0.1))
        .hex()
        .toString();
    const sidebarBorderColor = ((0, color_1.default)(quaternary).isDark()
        ? (0, color_1.default)(quaternary).lighten(0.15)
        : (0, color_1.default)(quaternary).darken(0.15))
        .hex()
        .toString();
    const sidebarSubnavBG = ((0, color_1.default)(quaternary).isDark() ? (0, color_1.default)(quaternary).lighten(0.1) : (0, color_1.default)(quaternary).darken(0.05))
        .hex()
        .toString();
    const sidebarSubnavHover = ((0, color_1.default)(sidebarSubnavBG).isDark()
        ? (0, color_1.default)(sidebarItemHover).lighten(0.1)
        : (0, color_1.default)(sidebarItemHover))
        .hex()
        .toString();
    const topbarBorder = (0, color_1.default)(headerBg)
        .darken(0.1)
        .hex()
        .toString();
    const topbarIconHover = ((0, color_1.default)(headerPrimary).isDark()
        ? (0, color_1.default)(headerPrimary).lighten(0.2)
        : (0, color_1.default)(headerPrimary).darken(0.2))
        .hex()
        .toString();
    const pageContentLight5 = (0, color_1.default)(secondary)
        .lighten(0.05)
        .hex()
        .toString();
    const pageContentLight10 = (0, color_1.default)(secondary)
        .lighten(0.1)
        .hex()
        .toString();
    const pageContentLight20 = (0, color_1.default)(secondary)
        .lighten(0.2)
        .hex()
        .toString();
    const pageContentLight30 = (0, color_1.default)(secondary)
        .lighten(0.3)
        .hex()
        .toString();
    const pageContentDark5 = (0, color_1.default)(secondary)
        .darken(0.05)
        .hex()
        .toString();
    const pageContentDark10 = (0, color_1.default)(secondary)
        .darken(0.1)
        .hex()
        .toString();
    html.style.setProperty('--headerbackground', headerBg);
    html.style.setProperty('--headerprimary', headerPrimary);
    html.style.setProperty('--primary', primary);
    html.style.setProperty('--secondary', secondary);
    html.style.setProperty('--tertiary', tertiary);
    html.style.setProperty('--tertiaryfade', tertiaryFade);
    html.style.setProperty('--tertiaryfade25', tertiaryFade25);
    html.style.setProperty('--tertiarylight5', tertiaryLight5);
    html.style.setProperty('--tertiarydark10', tertiaryDark10);
    html.style.setProperty('--tertiarytextcolor', tertiaryTextColor);
    html.style.setProperty('--quaternary', quaternary);
    html.style.setProperty('--mutedtext', automaticTextColor(secondary, primary, 'muted'));
    html.style.setProperty('--topbarborder', topbarBorder);
    html.style.setProperty('--topbariconhover', topbarIconHover);
    html.style.setProperty('--sidebartext', sidebarText);
    html.style.setProperty('--sidebaritemhover', sidebarItemHover);
    html.style.setProperty('--sidebarborder', 'rgba(0,0,0,0.2)');
    html.style.setProperty('--sidebarsubnavbg', sidebarSubnavBG);
    html.style.setProperty('--sidebarsubnavhover', sidebarSubnavHover);
    html.style.setProperty('--pagecontentbg', secondary);
    html.style.setProperty('--pagecontentborder', 'rgba(0,0,0,0.15)');
    html.style.setProperty('--pagecontentlight5', pageContentLight5);
    html.style.setProperty('--pagecontentlight10', pageContentLight10);
    html.style.setProperty('--pagecontentlight20', pageContentLight20);
    html.style.setProperty('--pagecontentlight30', pageContentLight30);
    html.style.setProperty('--pagecontentdark5', pageContentDark5);
    html.style.setProperty('--pagecontentdark10', pageContentDark10);
    html.style.setProperty('--pagecontentbuttontext', automaticTextColor(pageContentLight10, primary));
};
exports.default = setTheme;
