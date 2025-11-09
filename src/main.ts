/// <reference types="@figma/plugin-typings" />
import uiHtml from "./ui.html";

console.log("main.ts compiling", uiHtml.length);
figma.showUI(uiHtml, { width: 400, height: 300 });
