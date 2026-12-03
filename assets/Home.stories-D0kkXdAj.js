import{u as j,r as v,j as e,P as k,S,M as L}from"./iframe-DGZIWn6W.js";import{S as O,C as u,E as w}from"./Headers-RPBjgRN-.js";import{P as A,a as N}from"./Popular-CydinO5n.js";import"./preload-helper-PPVm8Dsz.js";import"./icons-Z81Pt94H.js";import"./OddsButton-CDmIVSkQ.js";import"./Panels-DoYM6_RR.js";const{expect:p,userEvent:R,within:y}=__STORYBOOK_MODULE_TEST__,P=(o,c,r)=>{const t=L[o];return e.jsx(w,{home:t.home,away:t.away,status:t.st,live:!!t.live,score:t.score,odds:t.o["1x2"],stream:t.stream,boosts:t.boosts,earlyPayout:t.ep,goldenSub:t.gs,selected:c[o],onSelect:(s,l)=>r(o,s,l)},o)};function I({showPopular:o,selected:c={}}){const{t:r,country:t}=j(),s=o&&t!=="IT",[l,x]=v.useState(c),[E,b]=v.useState(!1),f=(a,m,T)=>x(g=>({...g,[a]:T?[...g[a]||[],m]:(g[a]||[]).filter(B=>B!==m)})),i=S.t1,n=S.b1;return e.jsxs("div",{style:{width:"var(--phone-w)",background:"var(--fills-fill-bg-secondary)"},children:[s&&e.jsx(A,{level:"home",items:k.map(a=>({...a,selected:l[a.id]})),onSelect:f,onInfo:()=>b(!0)}),e.jsx("div",{className:"pslot",role:"img","aria-label":r("Existing BetMGM modules: promo banner, competition tiles, Top Boosts"),style:{marginTop:"var(--spacing-16)"},children:e.jsx("span",{className:"pslot-lab","aria-hidden":"true",children:"EXISTING BETMGM MODULES"})}),e.jsxs(O,{title:"Featured",children:[e.jsx("div",{className:"ftabs",role:"img","aria-label":r(s?"Featured tabs: Premier League selected":"Featured tabs: Top Events selected"),children:(s?["Premier League","NFL","LaLiga","Bundesliga"]:["Top Events","NFL","LaLiga","Bundesliga"]).map((a,m)=>e.jsx("span",{className:m===0?"on":"","aria-hidden":"true",children:r(a)},a))}),s?e.jsx(u,{competition:"pl",children:["ars","mun","avl","bha"].map(a=>P(a,l,f))}):e.jsxs(e.Fragment,{children:[e.jsx(u,{competition:"pl",children:["ars","mun"].map(a=>P(a,l,f))}),e.jsx(u,{competition:"atpch",sport:"tennis",market:"winner",children:e.jsx(w,{sport:"tennis",home:i.home,away:i.away,status:i.st,live:!0,tennis:i.tscore,flags:i.flags,odds:i.o.win,marketLabel:"Winner",stream:i.stream})}),e.jsx(u,{competition:"nba",sport:"basketball",market:"stacked",children:e.jsx(w,{sport:"basketball",home:n.home,away:n.away,status:n.st,live:!0,score:n.score,stacked:{hcp:n.o.hcp,tot:n.o.tot,win:n.o.win},stream:n.stream})})]})]}),E&&e.jsx(N,{onClose:()=>b(!1)})]})}const V={title:"Templates/Home screen",component:I,parameters:{frame:"free"},argTypes:{showPopular:{control:"boolean",description:"Show Popular: per market, off by default until compliance approves; Italy off. Off = the home as today, Top Events first in Featured"},selected:{control:!1}},args:{showPopular:!1}},d={name:"Show Popular off (today)",play:async({canvasElement:o})=>{await p(o.querySelector(".hsec")).toBeNull(),await p(y(o).getByRole("img",{name:"Featured tabs: Top Events selected"})).toBeInTheDocument()}},h={name:"Show Popular on",args:{showPopular:!0,selected:{mun:[0]}},play:async({canvasElement:o,globals:c})=>{const r=y(o),t=o.querySelector(".hsec");if(c.market==="IT"){await p(t).toBeNull();return}await p(t).not.toBeNull();const s=y(t).getAllByRole("button",{name:/^Aston Villa, /})[0];await R.click(s),await p(r.getAllByRole("button",{name:/^Aston Villa, /}).filter(l=>l.getAttribute("aria-pressed")==="true")).toHaveLength(2)}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Show Popular off (today)',
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelector('.hsec')).toBeNull();
    await expect(within(canvasElement).getByRole('img', {
      name: 'Featured tabs: Top Events selected'
    })).toBeInTheDocument();
  }
}`,...d.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Show Popular on',
  args: {
    showPopular: true,
    selected: {
      mun: [0]
    }
  },
  play: async ({
    canvasElement,
    globals
  }) => {
    const c = within(canvasElement),
      pop = canvasElement.querySelector('.hsec') as HTMLElement;
    if (globals.market === 'IT') {
      await expect(pop).toBeNull();
      return;
    } // Italy: Popular stays off whatever the setting
    await expect(pop).not.toBeNull();
    // one selection, one slip: picking in Popular lights the same price in Featured
    const avlPop = within(pop).getAllByRole('button', {
      name: /^Aston Villa, /
    })[0];
    await userEvent.click(avlPop);
    await expect(c.getAllByRole('button', {
      name: /^Aston Villa, /
    }).filter(b => b.getAttribute('aria-pressed') === 'true')).toHaveLength(2);
  }
}`,...h.parameters?.docs?.source}}};const G=["PopularOff","PopularOn"];export{d as PopularOff,h as PopularOn,G as __namedExportsOrder,V as default};
