"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "pages/api/auth/demo";
exports.ids = ["pages/api/auth/demo"];
exports.modules = {

/***/ "cookie":
/*!*************************!*\
  !*** external "cookie" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("cookie");

/***/ }),

/***/ "(api)/./pages/api/auth/demo.ts":
/*!********************************!*\
  !*** ./pages/api/auth/demo.ts ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ handler)\n/* harmony export */ });\n/* harmony import */ var cookie__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! cookie */ \"cookie\");\n/* harmony import */ var cookie__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(cookie__WEBPACK_IMPORTED_MODULE_0__);\n\nfunction handler(req, res) {\n    // Simple demo login setting a cookie with demo user email\n    res.setHeader(\"Set-Cookie\", cookie__WEBPACK_IMPORTED_MODULE_0___default().serialize(\"demo_user\", \"demo@example.com\", {\n        httpOnly: true,\n        path: \"/\"\n    }));\n    res.status(200).json({\n        ok: true,\n        email: \"demo@example.com\"\n    });\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFwaSkvLi9wYWdlcy9hcGkvYXV0aC9kZW1vLnRzIiwibWFwcGluZ3MiOiI7Ozs7OztBQUUyQjtBQUVaLFNBQVNDLFFBQVFDLEdBQW1CLEVBQUVDLEdBQW9CO0lBQ3ZFLDBEQUEwRDtJQUMxREEsSUFBSUMsU0FBUyxDQUFDLGNBQWNKLHVEQUFnQixDQUFDLGFBQWEsb0JBQW9CO1FBQzVFTSxVQUFVO1FBQ1ZDLE1BQU07SUFDUjtJQUNBSixJQUFJSyxNQUFNLENBQUMsS0FBS0MsSUFBSSxDQUFDO1FBQUVDLElBQUk7UUFBTUMsT0FBTztJQUFtQjtBQUM3RCIsInNvdXJjZXMiOlsid2VicGFjazovL2J1eWVyLWxlYWRzLWFwcC8uL3BhZ2VzL2FwaS9hdXRoL2RlbW8udHM/MDA2ZSJdLCJzb3VyY2VzQ29udGVudCI6WyJcbmltcG9ydCB7IE5leHRBcGlSZXF1ZXN0LCBOZXh0QXBpUmVzcG9uc2UgfSBmcm9tICduZXh0J1xuaW1wb3J0IGNvb2tpZSBmcm9tICdjb29raWUnXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIGhhbmRsZXIocmVxOiBOZXh0QXBpUmVxdWVzdCwgcmVzOiBOZXh0QXBpUmVzcG9uc2Upe1xuICAvLyBTaW1wbGUgZGVtbyBsb2dpbiBzZXR0aW5nIGEgY29va2llIHdpdGggZGVtbyB1c2VyIGVtYWlsXG4gIHJlcy5zZXRIZWFkZXIoJ1NldC1Db29raWUnLCBjb29raWUuc2VyaWFsaXplKCdkZW1vX3VzZXInLCAnZGVtb0BleGFtcGxlLmNvbScsIHtcbiAgICBodHRwT25seTogdHJ1ZSxcbiAgICBwYXRoOiAnLydcbiAgfSkpXG4gIHJlcy5zdGF0dXMoMjAwKS5qc29uKHsgb2s6IHRydWUsIGVtYWlsOiAnZGVtb0BleGFtcGxlLmNvbScgfSlcbn1cbiJdLCJuYW1lcyI6WyJjb29raWUiLCJoYW5kbGVyIiwicmVxIiwicmVzIiwic2V0SGVhZGVyIiwic2VyaWFsaXplIiwiaHR0cE9ubHkiLCJwYXRoIiwic3RhdHVzIiwianNvbiIsIm9rIiwiZW1haWwiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(api)/./pages/api/auth/demo.ts\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = (__webpack_exec__("(api)/./pages/api/auth/demo.ts"));
module.exports = __webpack_exports__;

})();