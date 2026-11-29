import{u as O,r as v,j as e,P as j,S as P,M as k}from"./iframe-CGybt5mt.js";import{S as L,C as u,E as w}from"./Headers-Bh22ByoO.js";import{P as N,a as R}from"./Popular-DE-B3NCw.js";import"./preload-helper-PPVm8Dsz.js";import"./icons-CEUm0zy6.js";import"./OddsButton-zK9K06WY.js";import"./Panels-TvBVlOK-.js";const{expect:p,userEvent:A,within:y}=__STORYBOOK_MODULE_TEST__,S=(o,c,r)=>{const t=k[o];return e.jsx(w,{home:t.home,away:t.away,status:t.st,live:!!t.live,score:t.score,odds:t.o["1x2"],stream:t.stream,boosts:t.boosts,earlyPayout:t.ep,selected:c[o],onSelect:(s,l)=>r(o,s,l)},o)};function I({showPopular:o,selected:c={}}){const{t:r,country:t}=O(),s=o&&t!=="IT",[l,T]=v.useState(c),[x,b]=v.useState(!1),f=(a,m,E)=>T(g=>({...g,[a]:E?[...g[a]||[],m]:(g[a]||[]).filter(B=>B!==m)})),i=P.t1,n=P.b1;return e.jsxs("div",{style:{width:"var(--phone-w)",background:"var(--fills-fill-bg-secondary)"},children:[s&&e.jsx(N,{level:"home",items:j.map(a=>({...a,selected:l[a.id]})),onSelect:f,onInfo:()=>b(!0)}),e.jsx("div",{className:"pslot",role:"img","aria-label":r("Existing BetMGM modules: promo banner, competition tiles, Top Boosts"),style:{marginTop:"var(--spacing-16)"},children:e.jsx("span",{className:"pslot-lab","aria-hidden":"true",children:"PROMO BANNER · COMPETITION TILES · TOP BOOSTS"})}),e.jsxs(L,{title:"Featured",children:[e.jsx("div",{className:"ftabs",role:"img","aria-label":r(s?"Featured tabs: Premier League selected":"Featured tabs: Top Events selected"),children:(s?["Premier League","NFL","LaLiga","Bundesliga"]:["Top Events","NFL","LaLiga","Bundesliga"]).map((a,m)=>e.jsx("span",{className:m===0?"on":"","aria-hidden":"true",children:r(a)},a))}),s?e.jsx(u,{competition:"pl",children:["ars","mun","avl","bha"].map(a=>S(a,l,f))}):e.jsxs(e.Fragment,{children:[e.jsx(u,{competition:"pl",children:["ars","mun"].map(a=>S(a,l,f))}),e.jsx(u,{competition:"atpch",sport:"tennis",market:"winner",children:e.jsx(w,{sport:"tennis",home:i.home,away:i.away,status:i.st,live:!0,tennis:i.tscore,flags:i.flags,odds:i.o.win,marketLabel:"Winner",stream:i.stream})}),e.jsx(u,{competition:"nba",sport:"basketball",market:"stacked",children:e.jsx(w,{sport:"basketball",home:n.home,away:n.away,status:n.st,live:!0,score:n.score,stacked:{hcp:n.o.hcp,tot:n.o.tot,win:n.o.win},stream:n.stream})})]})]}),x&&e.jsx(R,{onClose:()=>b(!1)})]})}const V={title:"Templates/Home screen",component:I,parameters:{frame:"free"},argTypes:{showPopular:{control:"boolean",description:"Show Popular: per market, off by default until compliance approves; Italy off. Off = the home as today, Top Events first in Featured"},selected:{control:!1}},args:{showPopular:!1}},d={name:"Show Popular off (today)",play:async({canvasElement:o})=>{await p(o.querySelector(".hsec")).toBeNull(),await p(y(o).getByRole("img",{name:"Featured tabs: Top Events selected"})).toBeInTheDocument()}},h={name:"Show Popular on",args:{showPopular:!0,selected:{mun:[0]}},play:async({canvasElement:o,globals:c})=>{const r=y(o),t=o.querySelector(".hsec");if(c.market==="IT"){await p(t).toBeNull();return}await p(t).not.toBeNull();const s=y(t).getAllByRole("button",{name:/^Aston Villa, /})[0];await A.click(s),await p(r.getAllByRole("button",{name:/^Aston Villa, /}).filter(l=>l.getAttribute("aria-pressed")==="true")).toHaveLength(2)}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}};const U=["PopularOff","PopularOn"];export{d as PopularOff,h as PopularOn,U as __namedExportsOrder,V as default};
