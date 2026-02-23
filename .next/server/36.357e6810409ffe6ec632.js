exports.ids = [36];
exports.modules = {

/***/ "Q12L":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__("cDcd");
var external_react_default = /*#__PURE__*/__webpack_require__.n(external_react_);

// EXTERNAL MODULE: external "styled-components"
var external_styled_components_ = __webpack_require__("Dtiu");
var external_styled_components_default = /*#__PURE__*/__webpack_require__.n(external_styled_components_);

// EXTERNAL MODULE: external "@styled-system/theme-get"
var theme_get_ = __webpack_require__("/JeY");

// EXTERNAL MODULE: external "@styled-system/css"
var css_ = __webpack_require__("ExBD");
var css_default = /*#__PURE__*/__webpack_require__.n(css_);

// CONCATENATED MODULE: ./src/layouts/child-categories-bar-menu/child-categories-bar-menu.style.tsx



const Fade = Object(external_styled_components_["keyframes"])(["from{opacity:0;}to{opacity:1;}"]);
const ChildCategoriesNavLinks = external_styled_components_default.a.div.withConfig({
  displayName: "child-categories-bar-menustyle__ChildCategoriesNavLinks",
  componentId: "bzqfou-0"
})(["display:flex;width:fit-content;position:relative;background-color:", ";border-radius:", ";border-width:1px;border-style:hidden;border-color:", ";animation:", " 0.3s ease-in-out;min-width:100%;margin:0px 2px;"], props => props.color || '#87c087', Object(theme_get_["themeGet"])('radii.base', '2px'), props => props.color || '#e4f4fc', Fade);
const ChildCategoryLink = external_styled_components_default.a.header.withConfig({
  displayName: "child-categories-bar-menustyle__ChildCategoryLink",
  componentId: "bzqfou-1"
})(props => css_default()({
  fontSize: ['base'],
  fontWeight: 'bold',
  display: 'flex',
  alignItems: 'center',
  flexDirection: 'row',
  color: props.depth === 'parent' ? props.open ? 'primary.regular' : 'text.bold' : props.open ? '#FFFFFF' : '#0D1136',
  cursor: 'pointer',
  transition: '0.15s ease-in-out',
  '&:hover': {
    color: '#FFFFFF'
  }
}), {
  padding: '5px 15px',
  outline: '0px',
  width: '100%',
  justifyContent: 'center',
  position: 'relative'
}); // export const ChildCategoryLink = styled.div`
//     padding: 0 15px;
//     display: flex;
//     flex-direction: row;
//     width: 100%;
//     justify-content: center;
//     position: relative;
// `;

const RequestMedicine = external_styled_components_default.a.span.withConfig({
  displayName: "child-categories-bar-menustyle__RequestMedicine",
  componentId: "bzqfou-2"
})(["width:100%;height:50px;display:flex;align-items:center;margin-bottom:20px;padding-left:50px;background-color:", ";font-size:calc(", " - 1px);font-weight:", ";color:", ";cursor:pointer;@media (max-width:990px){justify-content:center;padding:0;border-radius:", ";}"], Object(theme_get_["themeGet"])('colors.primary.regular', '#009e7f'), Object(theme_get_["themeGet"])('fontSizes.base', '15px'), Object(theme_get_["themeGet"])('fontWeights.bold', '700'), Object(theme_get_["themeGet"])('colors.white', '#ffffff'), Object(theme_get_["themeGet"])('radii.base', '6px'));
const SidebarWrapper = external_styled_components_default.a.div.withConfig({
  displayName: "child-categories-bar-menustyle__SidebarWrapper",
  componentId: "bzqfou-3"
})(["padding:45px 0px;padding-top:35px;padding-right:0;@media (max-width:1199px){padding:40px 0px;padding-right:0;}@media (max-width:990px){padding:0;}"]);
const CategoryWrapper = external_styled_components_default.a.div.withConfig({
  displayName: "child-categories-bar-menustyle__CategoryWrapper",
  componentId: "bzqfou-4"
})(["position:relative;width:100%;"]);
const TreeWrapper = external_styled_components_default.a.div.withConfig({
  displayName: "child-categories-bar-menustyle__TreeWrapper",
  componentId: "bzqfou-5"
})(["display:flex;width:100%;position:relative;background-color:", ";border-radius:", ";border-width:2px;border-style:solid;border-color:", ";"], props => props.color || 'white', Object(theme_get_["themeGet"])('radii.base', '6px'), props => props.color || '#e4f4fc');
const PopoverHandler = external_styled_components_default.a.div.withConfig({
  displayName: "child-categories-bar-menustyle__PopoverHandler",
  componentId: "bzqfou-6"
})(["font-size:calc(", " - 1px);font-weight:", ";color:", ";display:flex;align-items:center;justify-content:space-between;> div{display:flex;align-items:center;&:first-child{flex-grow:1;svg{margin-right:10px;}}&:last-child{color:", ";}}"], Object(theme_get_["themeGet"])('fontSizes.base', '15px'), Object(theme_get_["themeGet"])('fontWeights.bold', '700'), Object(theme_get_["themeGet"])('colors.text.bold', '#0D1136'), Object(theme_get_["themeGet"])('colors.text.regular', '#77798c'));
const Loading = external_styled_components_default.a.div.withConfig({
  displayName: "child-categories-bar-menustyle__Loading",
  componentId: "bzqfou-7"
})(["width:100%;padding:10px;display:flex;align-items:center;justify-content:center;font-size:calc(", " - 1px);color:", ";"], Object(theme_get_["themeGet"])('fontSizes.base', '15px'), Object(theme_get_["themeGet"])('colors.text.bold', '#0D1136'));
// EXTERNAL MODULE: external "next/router"
var router_ = __webpack_require__("4Q3z");
var router_default = /*#__PURE__*/__webpack_require__.n(router_);

// CONCATENATED MODULE: ./src/layouts/child-categories-bar-menu/child-categories-bar-menu.tsx
var __jsx = external_react_default.a.createElement;




const ChildCategoriesBarMenu = ({
  className,
  items = [],
  categorySelectedId,
  onChildCategoryClick
}) => {
  const onlyChildCategories = items.filter(item => item.parent_id === categorySelectedId);
  return __jsx(ChildCategoriesNavLinks, null, onlyChildCategories.map((item, index) => {
    var _router$query;

    return __jsx(ChildCategoryLink // href={item.slug}
    // label={item.name}
    , {
      open: (router_default.a === null || router_default.a === void 0 ? void 0 : (_router$query = router_default.a.query) === null || _router$query === void 0 ? void 0 : _router$query.category) === item.slug,
      onClick: () => onChildCategoryClick(item.slug, item.id) // intlId={item.id}
      // dynamic={item.dynamic}
      ,
      key: index
    }, item.name);
  }));
};

/* harmony default export */ var child_categories_bar_menu = __webpack_exports__["default"] = (ChildCategoriesBarMenu); // banner
// : 
// "images/grocery-default-image.png"
// children
// : 
// []
// icon
// : 
// "FruitsVegetable"
// id
// : 
// "65a358c8cc5db3c66b2512f4"
// name
// : 
// "Fruits"
// parent_id
// : 
// "6598d37092897810deee6725"
// slug
// : 
// "fruits"

/***/ })

};;