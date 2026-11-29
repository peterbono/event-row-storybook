import{j as t}from"./iframe-CSjeBwUq.js";import{a as g,B as b}from"./Behind-f68_6kZJ.js";import"./preload-helper-PPVm8Dsz.js";import"./icons-DspQfwoZ.js";import"./Panels-DFpkhyGv.js";import"./Headers-ln6l4iA9.js";import"./OddsButton-TfTRXdVS.js";const{expect:p,userEvent:d,within:f}=__STORYBOOK_MODULE_TEST__,x={title:"Components/MatchSheet",component:g,parameters:{frame:"device"},decorators:[e=>t.jsxs(t.Fragment,{children:[t.jsx(b,{}),t.jsx(e,{})]})],argTypes:{match:{control:"select",options:["ars","bha","bmg","rma","t1","b1","e1"],description:"Tabs follow the match offers"},tab:{control:"select",options:["bb","boosts","ep","gs"],description:"Every tab is a slot (BetMGM module as-is); only the Boosts count is ours"},favourite:{description:"Toggle on = filled star + Fills/fill-toggle-on"},watch:{description:"Toggle on = stream playing under the row"},stats:{description:"Toggle on = quick stats open under the row"}},args:{match:"ars",tab:"bb",favourite:!1,watch:!1,stats:!1}},r={name:"Bet Builder slot"},s={name:"Boosts slot",args:{tab:"boosts"}},o={name:"Early Payout slot",args:{tab:"ep"}},n={name:"Golden Sub slot",args:{tab:"gs"}},c={name:"Toggles on",args:{favourite:!0,watch:!0,stats:!0}},l={args:{match:"t1"}},i={name:"Single offer (no tab bar)",args:{match:"bmg"}},m={name:"Tabs, keyboard",globals:{market:"UK"},play:async({canvasElement:e})=>{const a=f(e);a.getAllByRole("tab")[0].focus(),await d.keyboard("{ArrowRight}"),await p(a.getAllByRole("tab")[1]).toHaveAttribute("aria-selected","true")}},u={play:async({canvasElement:e})=>{const a=e.querySelector('[data-act="fav"]');await d.click(a),await p(a).toHaveAttribute("aria-pressed","true")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Bet Builder slot'
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Boosts slot',
  args: {
    tab: 'boosts'
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Early Payout slot',
  args: {
    tab: 'ep'
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Golden Sub slot',
  args: {
    tab: 'gs'
  }
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Toggles on',
  args: {
    favourite: true,
    watch: true,
    stats: true
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    match: 't1'
  }
}`,...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Single offer (no tab bar)',
  args: {
    match: 'bmg'
  }
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Tabs, keyboard',
  globals: {
    market: 'UK'
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement),
      first = c.getAllByRole('tab')[0];
    first.focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(c.getAllByRole('tab')[1]).toHaveAttribute('aria-selected', 'true');
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const b = canvasElement.querySelector('[data-act="fav"]') as HTMLElement;
    await userEvent.click(b);
    await expect(b).toHaveAttribute('aria-pressed', 'true');
  }
}`,...u.parameters?.docs?.source}}};const A=["BetBuilderSlot","BoostsSlot","EarlyPayoutSlot","GoldenSubSlot","TogglesOn","Tennis","SingleOffer","TabsKeyboard","ToggleFavourite"];export{r as BetBuilderSlot,s as BoostsSlot,o as EarlyPayoutSlot,n as GoldenSubSlot,i as SingleOffer,m as TabsKeyboard,l as Tennis,u as ToggleFavourite,c as TogglesOn,A as __namedExportsOrder,x as default};
