import{j as e}from"./iframe-_90ztAqB.js";import{O as t}from"./OddsButton-C6ul0uTF.js";import"./preload-helper-PPVm8Dsz.js";import"./icons-CeKReO-r.js";const{expect:v,userEvent:S,within:h}=__STORYBOOK_MODULE_TEST__,y={title:"Components/OddsButton",component:t,parameters:{frame:"free"},decorators:[a=>e.jsx("div",{className:"sb-cells",children:e.jsx(a,{})})],argTypes:{price:{control:{type:"number",step:.05},description:"Decimal price; null = unavailable"},state:{control:"select",options:["default","pressed","selected","selected-pressed","unavailable","suspended","selected-suspended","focus"],description:"Pressed and focus are forced here; on the phone they follow input"},movement:{control:"inline-radio",options:["none","up","down"],description:"Corner wedge 12 × 12 for 3 s (Motion/duration-change-highlight): up top right, down bottom right"},format:{control:"inline-radio",options:["market","dec","frac"],description:"market = the toolbar market default (UK fractional)"},width:{control:"inline-radio",options:["standard","wide"],description:"56 (3-way) or 88 (2-way markets)"},outcome:{control:"text",description:"Outcome in the accessible name"},line:{control:"text",description:"Lined variant: market line above the price (basketball handicap / total, tennis games and sets, e-sports map handicap)"}},args:{price:1.45,state:"default",movement:"none",format:"market",width:"standard",outcome:"Arsenal"}},r={},f=[["Default","default","none"],["Pressed","pressed","none"],["Selected","selected","none"],["Selected pressed","selected-pressed","none"],["Up","default","up"],["Down","default","down"],["Selected up","selected","up"],["Selected down","selected","down"],["Unavailable","unavailable","none"],["Suspended","suspended","none"],["Selected suspended","selected-suspended","none"],["Focus","focus","none"]],n={render:a=>e.jsx(e.Fragment,{children:f.map(([s,g,b])=>e.jsxs("div",{className:"sb-cell",children:[e.jsx(t,{...a,state:g,movement:b,outcome:`Arsenal ${s}`}),e.jsx("small",{children:s})]},s))})},o={args:{format:"dec",price:4.2}},c={args:{format:"frac",price:4.2}},l={args:{width:"wide",outcome:"Over (Total Goals 2.5)",price:1.9}},d={args:{state:"unavailable"}},i={args:{state:"suspended"}},p={name:"Selected suspended",args:{state:"selected-suspended"}},m={play:async({canvasElement:a})=>{const s=h(a).getByRole("button");await S.click(s),await v(s).toHaveAttribute("aria-pressed","true"),await S.click(s),await v(s).toHaveAttribute("aria-pressed","false")}},u={render:a=>e.jsxs(e.Fragment,{children:[[["+4.5",1.83],["O 205.5",1.83],["-1.5",2.1]].map(([s,g])=>e.jsxs("div",{className:"sb-cell",children:[e.jsx(t,{...a,line:s,price:g,outcome:"BOS Celtics"}),e.jsx("small",{children:s})]},s)),e.jsxs("div",{className:"sb-cell",children:[e.jsx(t,{...a,line:"+4.5",price:1.83,state:"selected",outcome:"Selected lined"}),e.jsx("small",{children:"Selected"})]}),e.jsxs("div",{className:"sb-cell",children:[e.jsx(t,{...a,line:"-4.5",price:2,movement:"up",outcome:"Up lined"}),e.jsx("small",{children:"Up"})]})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:'{\n  render: a => <>{STATES.map(([l, s, m]) => <div className="sb-cell" key={l}><OddsButton {...a} state={s} movement={m} outcome={`Arsenal ${l}`} /><small>{l}</small></div>)}</>\n}',...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    format: 'dec',
    price: 4.20
  }
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    format: 'frac',
    price: 4.20
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    width: 'wide',
    outcome: 'Over (Total Goals 2.5)',
    price: 1.90
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'unavailable'
  }
}`,...d.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'suspended'
  }
}`,...i.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Selected suspended',
  args: {
    state: 'selected-suspended'
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const b = within(canvasElement).getByRole('button');
    await userEvent.click(b);
    await expect(b).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(b);
    await expect(b).toHaveAttribute('aria-pressed', 'false');
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: a => <>{[['+4.5', 1.83], ['O 205.5', 1.83], ['-1.5', 2.10]].map(([l, p]) => <div className="sb-cell" key={l as string}><OddsButton {...a} line={l as string} price={p as number} outcome="BOS Celtics" /><small>{l}</small></div>)}
    <div className="sb-cell"><OddsButton {...a} line="+4.5" price={1.83} state="selected" outcome="Selected lined" /><small>Selected</small></div>
    <div className="sb-cell"><OddsButton {...a} line="-4.5" price={2.00} movement="up" outcome="Up lined" /><small>Up</small></div></>
}`,...u.parameters?.docs?.source}}};const k=["Playground","AllStates","Decimal","Fractional","Wide","Unavailable","Suspended","SelectedSuspended","ToggleSelection","Lined"];export{n as AllStates,o as Decimal,c as Fractional,u as Lined,r as Playground,p as SelectedSuspended,i as Suspended,m as ToggleSelection,d as Unavailable,l as Wide,k as __namedExportsOrder,y as default};
