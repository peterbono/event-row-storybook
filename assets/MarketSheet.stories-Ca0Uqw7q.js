import{j as e}from"./iframe-CSjeBwUq.js";import{M as c,B as n}from"./Behind-f68_6kZJ.js";import"./preload-helper-PPVm8Dsz.js";import"./icons-DspQfwoZ.js";import"./Panels-DFpkhyGv.js";import"./Headers-ln6l4iA9.js";import"./OddsButton-TfTRXdVS.js";const{expect:i,userEvent:l,within:m}=__STORYBOOK_MODULE_TEST__,x={title:"Components/MarketSheet",component:c,parameters:{frame:"device"},decorators:[s=>e.jsxs(e.Fragment,{children:[e.jsx(n,{}),e.jsx(s,{})]})],argTypes:{selected:{control:"select",options:["1x2","dc","btts","ou","h1","h2","h1tg","h2tg","ep","tc","tq"],description:"Bold + check; Italy hides Early Payout"}},args:{selected:"1x2"}},t={name:"11 UK markets"},r={args:{selected:"ou"}},a={play:async({canvasElement:s})=>{const o=m(s).getAllByRole("radio")[1];await l.click(o),await i(o).toHaveAttribute("aria-checked","true")}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: '11 UK markets'
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    selected: 'ou'
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const r = within(canvasElement).getAllByRole('radio')[1];
    await userEvent.click(r);
    await expect(r).toHaveAttribute('aria-checked', 'true');
  }
}`,...a.parameters?.docs?.source}}};const S=["UKMarkets","TotalGoalsSelected","SelectByClick"];export{a as SelectByClick,r as TotalGoalsSelected,t as UKMarkets,S as __namedExportsOrder,x as default};
