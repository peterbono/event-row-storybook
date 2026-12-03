import{P as r,j as a,r as y}from"./iframe-DGZIWn6W.js";import{P as u,a as v}from"./Popular-CydinO5n.js";import"./preload-helper-PPVm8Dsz.js";import"./icons-Z81Pt94H.js";import"./Headers-RPBjgRN-.js";import"./OddsButton-CDmIVSkQ.js";import"./Panels-DoYM6_RR.js";const{expect:n,userEvent:g,within:w}=__STORYBOOK_MODULE_TEST__,T={title:"Components/Popular",component:u,parameters:{frame:"free"},decorators:[e=>a.jsx("div",{style:{width:"var(--phone-w)",background:"var(--fills-fill-bg-secondary)"},children:a.jsx(e,{})})],argTypes:{level:{control:"inline-radio",options:["home","page"],description:"home = 3-row preview, title with chevron and (i); page = level 2, the full list"},items:{description:"Pre-match matches already ordered by bets placed. Fewer than 3: the home section is not drawn"}},args:{level:"home",items:r}},o={name:"Home preview, 3 rows",play:async({canvasElement:e})=>{const t=w(e);await n(t.getByRole("button",{name:"Popular, see all"})).toBeInTheDocument(),await n(t.getByRole("button",{name:"How Popular is ordered"})).toBeInTheDocument(),await n(e.querySelectorAll(".row")).toHaveLength(3)}},s={name:"Home preview, competition changes",args:{items:["mun","avl","t6","bha"].map(e=>({id:e}))}},c={name:"Fewer than 3 (renders nothing)",args:{items:r.slice(0,2)},render:e=>a.jsxs(a.Fragment,{children:[a.jsx(u,{...e}),a.jsx("p",{className:"sb-note",children:"Nothing is drawn: 2 matches qualify, 3 are needed. The home stays as today, Top Events included."})]}),play:async({canvasElement:e})=>{await n(e.querySelector(".hsec")).toBeNull()}},l={name:"Suspended row keeps its state",args:{items:r.map(e=>e.id==="avl"?{...e,suspended:{reason:"Technical pause"}}:e)}},i={name:"Selected (gold, same as everywhere)",args:{items:r.map(e=>e.id==="mun"?{...e,selected:[0]}:e)}},m={name:"Level 2, full list",args:{level:"page",items:r.map(e=>e.id==="mun"?{...e,selected:[0]}:e)},play:async({canvasElement:e})=>{await n(e.querySelectorAll(".row")).toHaveLength(r.length),await n(e.querySelectorAll(".grp")).toHaveLength(5)}},p={name:"Level 2, empty",args:{level:"page",items:[]}};function R({startOpen:e}){const[t,h]=y.useState(e);return a.jsxs(a.Fragment,{children:[a.jsx("div",{"aria-hidden":t||void 0,...t?{inert:""}:{},children:a.jsx(u,{level:"page",items:r,onInfo:()=>h(!0)})}),t&&a.jsx(v,{onClose:()=>h(!1)})]})}const d={name:"The (i) sheet",parameters:{frame:"device"},decorators:[e=>a.jsx(e,{})],render:()=>a.jsx(R,{startOpen:!0}),play:async({canvasElement:e})=>{const t=w(e);await n(t.getByRole("dialog",{name:"How Popular works"})).toBeInTheDocument(),await g.click(t.getByRole("button",{name:"OK"})),await n(t.queryByRole("dialog")).toBeNull(),await g.click(t.getByRole("button",{name:"How Popular is ordered"})),await n(t.getByRole("dialog",{name:"How Popular works"})).toBeInTheDocument()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Home preview, 3 rows',
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await expect(c.getByRole('button', {
      name: 'Popular, see all'
    })).toBeInTheDocument();
    await expect(c.getByRole('button', {
      name: 'How Popular is ordered'
    })).toBeInTheDocument();
    await expect(canvasElement.querySelectorAll('.row')).toHaveLength(3);
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Home preview, competition changes',
  args: {
    items: ['mun', 'avl', 't6', 'bha'].map(id => ({
      id
    }))
  }
}`,...s.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Fewer than 3 (renders nothing)',
  args: {
    items: POPULAR_ORDER.slice(0, 2)
  },
  render: a => <><PopularSection {...a} /><p className="sb-note">Nothing is drawn: 2 matches qualify, 3 are needed. The home stays as today, Top Events included.</p></>,
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelector('.hsec')).toBeNull();
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Suspended row keeps its state',
  args: {
    items: POPULAR_ORDER.map(it => it.id === 'avl' ? {
      ...it,
      suspended: {
        reason: 'Technical pause'
      }
    } : it)
  }
}`,...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Selected (gold, same as everywhere)',
  args: {
    items: POPULAR_ORDER.map(it => it.id === 'mun' ? {
      ...it,
      selected: [0]
    } : it)
  }
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Level 2, full list',
  args: {
    level: 'page',
    items: POPULAR_ORDER.map(it => it.id === 'mun' ? {
      ...it,
      selected: [0]
    } : it)
  },
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelectorAll('.row')).toHaveLength(POPULAR_ORDER.length);
    await expect(canvasElement.querySelectorAll('.grp')).toHaveLength(5);
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Level 2, empty',
  args: {
    level: 'page',
    items: []
  }
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'The (i) sheet',
  parameters: {
    frame: 'device'
  },
  decorators: [S => <S />],
  render: () => <WithSheet startOpen />,
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await expect(c.getByRole('dialog', {
      name: 'How Popular works'
    })).toBeInTheDocument();
    await userEvent.click(c.getByRole('button', {
      name: 'OK'
    }));
    await expect(c.queryByRole('dialog')).toBeNull();
    await userEvent.click(c.getByRole('button', {
      name: 'How Popular is ordered'
    }));
    await expect(c.getByRole('dialog', {
      name: 'How Popular works'
    })).toBeInTheDocument();
  }
}`,...d.parameters?.docs?.source}}};const L=["Default","GroupedByCompetition","FewerThan3","SuspendedRow","Selected","Level2","Level2Empty","InfoSheet"];export{o as Default,c as FewerThan3,s as GroupedByCompetition,d as InfoSheet,m as Level2,p as Level2Empty,i as Selected,l as SuspendedRow,L as __namedExportsOrder,T as default};
