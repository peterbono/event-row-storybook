import{j as e,S as p,M as s,r as L}from"./iframe-CSjeBwUq.js";import{b as U,F as l,S as W,C as R,E as o,c as _,a as Y}from"./Headers-ln6l4iA9.js";import{S as D,W as I,Q as K}from"./Panels-DFpkhyGv.js";import"./preload-helper-PPVm8Dsz.js";import"./icons-DspQfwoZ.js";import"./OddsButton-TfTRXdVS.js";const{expect:q,userEvent:O,within:z}=__STORYBOOK_MODULE_TEST__,oe={title:"Components/List parts"},n={argTypes:{market:{control:"select",options:["1x2","dc","btts","ou","winner","stacked"],description:"Label set centred on the buttons"},competition:{control:"select",options:["pl","laliga","mls","cf","seriea","atpch","itfw","nba","eul","cs2","dota"],description:"Official icon: flag 18 px, game icon 16 px"},sport:{control:"inline-radio",options:["football","tennis","basketball","esports"]},showSport:{description:"Sport subline (mixed lists); off on a sport page (44 px header)"}}},i=r=>e.jsx("section",{className:"gsec"+(r.sport==="tennis"?" tn2":"")+(r.showSport===!1?" sppage":""),children:e.jsx(U,{...r})}),d={...n,name:"CompetitionHeader 1·X·2",render:i,args:{market:"1x2",competition:"pl",sport:"football",showSport:!0}},u={...n,name:"CompetitionHeader 1X·12·X2",render:i,args:{market:"dc",competition:"laliga",sport:"football",showSport:!0}},S={...n,name:"CompetitionHeader Yes·No",render:i,args:{market:"btts",competition:"seriea",sport:"football",showSport:!0}},g={...n,name:"CompetitionHeader Over·Under",render:i,args:{market:"ou",competition:"cf",sport:"football",showSport:!0}},h={...n,name:"CompetitionHeader, sport page (no subline)",render:i,args:{market:"1x2",competition:"pl",sport:"football",showSport:!1}},b={...n,name:"CompetitionHeader, tennis 1·2",render:i,args:{market:"winner",competition:"atpch",sport:"tennis",showSport:!0}},k={...n,name:"CompetitionHeader, basketball stacked",render:i,args:{market:"stacked",competition:"nba",sport:"basketball",showSport:!0}},w={...n,name:"CompetitionHeader, eSports game icon",render:i,args:{market:"winner",competition:"cs2",sport:"esports",showSport:!0}},y={name:"Sport page header",parameters:{frame:"free"},render:()=>e.jsxs("div",{style:{width:"var(--phone-w)",background:"var(--fills-fill-bg-secondary)"},children:[e.jsx(Y,{sport:"tennis"}),e.jsx("div",{className:"sppage",children:e.jsx(R,{competition:"atpch",market:"winner",sport:"tennis",showSport:!1,children:e.jsx(o,{sport:"tennis",home:p.t3.home,away:p.t3.away,status:p.t3.st,flags:["mex","chi"],odds:p.t3.o.win,marketLabel:"Winner"})})})]})},G=["ars","bha","avl","mun","bmg"].map(r=>s[r]),v={name:"See more / See less",parameters:{frame:"free"},render:()=>e.jsx("div",{style:{width:"var(--phone-w)"},children:e.jsx(R,{competition:"pl",children:G.map(r=>e.jsx(o,{home:r.home,away:r.away,status:r.st,live:!!r.live,score:r.score,odds:r.o["1x2"]},r.id))})}),play:async({canvasElement:r})=>{const t=r.querySelector(".seemore");await O.click(t),await q(r.querySelector(".seemore")).toHaveAttribute("aria-expanded","true")}},x={name:"SeeMore, collapsed and expanded",render:()=>e.jsxs("div",{style:{display:"grid"},children:[e.jsx(_,{}),e.jsx(_,{open:!0})]})},f={name:"SectionTitle",parameters:{frame:"free"},render:()=>e.jsxs("div",{style:{width:"var(--phone-w)"},children:[e.jsx(W,{title:"Live"}),e.jsx(W,{title:"Upcoming"})]})};function J(){const[r,t]=L.useState(!1),[c,Q]=L.useState(!0);return e.jsxs("div",{className:"listbar",style:{position:"static"},children:[e.jsx(l,{kind:"stream",pressed:r,onChange:t}),e.jsx(l,{kind:"favourites",pressed:c,onChange:Q})]})}const H={name:"FilterToggle, off and on",render:()=>e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"listbar",style:{position:"static"},children:[e.jsx(l,{kind:"stream"}),e.jsx(l,{kind:"favourites"})]}),e.jsxs("div",{className:"listbar",style:{position:"static"},children:[e.jsx(l,{kind:"stream",pressed:!0}),e.jsx(l,{kind:"favourites",pressed:!0})]})]})},C={name:"FilterToggle, interactive",render:()=>e.jsx(J,{}),play:async({canvasElement:r})=>{const[t]=z(r).getAllByRole("button");await O.click(t),await q(t).toHaveAttribute("aria-pressed","true")}},V=r=>({hcp:r.o.hcp,tot:r.o.tot,win:r.o.win}),A=r=>{const t=s[r]||p[r],c=t.sport==="tennis"?e.jsx(o,{sport:"tennis",home:t.home,away:t.away,status:t.st,live:!0,tennis:t.tscore,flags:t.flags,odds:t.o.win,marketLabel:"Winner"}):t.sport==="basketball"?e.jsx(o,{sport:"basketball",home:t.home,away:t.away,status:t.st,live:!0,score:t.score,stacked:V(t)}):t.sport==="esports"?e.jsx(o,{sport:"esports",home:t.home,away:t.away,status:t.st,live:!0,score:t.score,rounds:t.rounds,odds:t.o.win,marketLabel:"Winner"}):e.jsx(o,{home:t.home,away:t.away,status:t.st,live:!0,score:t.score,odds:t.o["1x2"]});return e.jsxs("div",{className:t.sport==="tennis"?"tn2":"",children:[c,e.jsx(K,{match:t})]})},E={name:"QuickStatsPanel, football",render:()=>A("ars")},j={name:"QuickStatsPanel, tennis",render:()=>A("t1")},T={name:"QuickStatsPanel, basketball",render:()=>A("b1")},M={name:"QuickStatsPanel, eSports",render:()=>A("e1")},P={name:"WatchPanel, 16:9 slot",render:()=>e.jsxs(e.Fragment,{children:[e.jsx(o,{home:s.ars.home,away:s.ars.away,status:s.ars.st,live:!0,score:s.ars.score,odds:s.ars.o["1x2"],stream:!0}),e.jsx(I,{match:s.ars})]})},m={name:"SlotExistingModule",parameters:{frame:"device"},render:r=>e.jsx("div",{className:"sheet",style:{position:"absolute",bottom:0,animation:"none"},children:e.jsx(D,{...r})}),args:{title:"Bet Builder",kind:"table",count:2},argTypes:{kind:{control:"inline-radio",options:["table","ep","boost"],description:"table = market table module, ep = Early Payout panel, boost = boost cards"}}},B={...m,name:"SlotExistingModule, Early Payout",args:{title:"Early Payout",kind:"ep"}},F={...m,name:"SlotExistingModule, Boosts",args:{title:"Price boosts",kind:"boost",count:2}};function Z(){const[r,t]=L.useState(!1),[c,Q]=L.useState(!1),X=["ars","bmg","bha"].map(a=>s[a]).filter(a=>!r||a.stream);return e.jsxs("div",{style:{width:"var(--phone-w)",background:"var(--fills-fill-bg-secondary)"},children:[e.jsxs("div",{className:"listbar",style:{position:"static"},children:[e.jsx(l,{kind:"stream",pressed:r,onChange:t}),e.jsx("button",{className:"sbtn",style:{marginLeft:"auto"},"aria-pressed":c,onClick:()=>Q(!c),children:"Short names"})]}),e.jsx(R,{competition:"pl",children:X.map(a=>e.jsx(o,{home:a.home,away:a.away,status:a.st,live:!!a.live,score:a.score,odds:a.o["1x2"],stream:a.stream,shortNames:c},a.id))})]})}const N={name:"Stream filter and Long names toggles",parameters:{frame:"free"},render:()=>e.jsx(Z,{}),play:async({canvasElement:r})=>{await O.click(r.querySelector(".iconbtn")),await q(r.querySelectorAll(".row")).toHaveLength(1)}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  ...hMeta,
  name: 'CompetitionHeader 1·X·2',
  render: H,
  args: {
    market: '1x2',
    competition: 'pl',
    sport: 'football',
    showSport: true
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  ...hMeta,
  name: 'CompetitionHeader 1X·12·X2',
  render: H,
  args: {
    market: 'dc',
    competition: 'laliga',
    sport: 'football',
    showSport: true
  }
}`,...u.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  ...hMeta,
  name: 'CompetitionHeader Yes·No',
  render: H,
  args: {
    market: 'btts',
    competition: 'seriea',
    sport: 'football',
    showSport: true
  }
}`,...S.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...hMeta,
  name: 'CompetitionHeader Over·Under',
  render: H,
  args: {
    market: 'ou',
    competition: 'cf',
    sport: 'football',
    showSport: true
  }
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...hMeta,
  name: 'CompetitionHeader, sport page (no subline)',
  render: H,
  args: {
    market: '1x2',
    competition: 'pl',
    sport: 'football',
    showSport: false
  }
}`,...h.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...hMeta,
  name: 'CompetitionHeader, tennis 1·2',
  render: H,
  args: {
    market: 'winner',
    competition: 'atpch',
    sport: 'tennis',
    showSport: true
  }
}`,...b.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  ...hMeta,
  name: 'CompetitionHeader, basketball stacked',
  render: H,
  args: {
    market: 'stacked',
    competition: 'nba',
    sport: 'basketball',
    showSport: true
  }
}`,...k.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  ...hMeta,
  name: 'CompetitionHeader, eSports game icon',
  render: H,
  args: {
    market: 'winner',
    competition: 'cs2',
    sport: 'esports',
    showSport: true
  }
}`,...w.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Sport page header',
  parameters: {
    frame: 'free'
  },
  render: () => <div style={{
    width: 'var(--phone-w)',
    background: 'var(--fills-fill-bg-secondary)'
  }}><SportPageHeader sport="tennis" />
    <div className="sppage"><CompetitionBlock competition="atpch" market="winner" sport="tennis" showSport={false}>
      <EventRow sport="tennis" home={SM.t3.home} away={SM.t3.away} status={SM.t3.st} flags={['mex', 'chi']} odds={SM.t3.o.win as number[]} marketLabel="Winner" />
    </CompetitionBlock></div></div>
}`,...y.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'See more / See less',
  parameters: {
    frame: 'free'
  },
  render: () => <div style={{
    width: 'var(--phone-w)'
  }}><CompetitionBlock competition="pl">{fb.map(m => <EventRow key={m.id} home={m.home} away={m.away} status={m.st} live={!!m.live} score={m.score} odds={m.o['1x2'] as Price[]} />)}</CompetitionBlock></div>,
  play: async ({
    canvasElement
  }) => {
    const b = canvasElement.querySelector('.seemore') as HTMLElement;
    await userEvent.click(b);
    await expect(canvasElement.querySelector('.seemore')).toHaveAttribute('aria-expanded', 'true');
  }
}`,...v.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'SeeMore, collapsed and expanded',
  render: () => <div style={{
    display: 'grid'
  }}><SeeMore /><SeeMore open /></div>
}`,...x.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'SectionTitle',
  parameters: {
    frame: 'free'
  },
  render: () => <div style={{
    width: 'var(--phone-w)'
  }}><SectionTitle title="Live" /><SectionTitle title="Upcoming" /></div>
}`,...f.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'FilterToggle, off and on',
  render: () => <><div className="listbar" style={{
      position: 'static'
    }}><FilterToggle kind="stream" /><FilterToggle kind="favourites" /></div>
    <div className="listbar" style={{
      position: 'static'
    }}><FilterToggle kind="stream" pressed /><FilterToggle kind="favourites" pressed /></div></>
}`,...H.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'FilterToggle, interactive',
  render: () => <Toggles />,
  play: async ({
    canvasElement
  }) => {
    const [stream] = within(canvasElement).getAllByRole('button');
    await userEvent.click(stream);
    await expect(stream).toHaveAttribute('aria-pressed', 'true');
  }
}`,...C.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'QuickStatsPanel, football',
  render: () => qsRender('ars')
}`,...E.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'QuickStatsPanel, tennis',
  render: () => qsRender('t1')
}`,...j.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'QuickStatsPanel, basketball',
  render: () => qsRender('b1')
}`,...T.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'QuickStatsPanel, eSports',
  render: () => qsRender('e1')
}`,...M.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'WatchPanel, 16:9 slot',
  render: () => <><EventRow home={MATCHES.ars.home} away={MATCHES.ars.away} status={MATCHES.ars.st} live score={MATCHES.ars.score} odds={MATCHES.ars.o['1x2'] as Price[]} stream /><WatchPanel match={MATCHES.ars} /></>
}`,...P.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'SlotExistingModule',
  parameters: {
    frame: 'device'
  },
  render: a => <div className="sheet" style={{
    position: 'absolute',
    bottom: 0,
    animation: 'none'
  }}><SlotExistingModule {...a} /></div>,
  args: {
    title: 'Bet Builder',
    kind: 'table',
    count: 2
  },
  argTypes: {
    kind: {
      control: 'inline-radio',
      options: ['table', 'ep', 'boost'],
      description: 'table = market table module, ep = Early Payout panel, boost = boost cards'
    }
  }
}`,...m.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  ...SlotTable,
  name: 'SlotExistingModule, Early Payout',
  args: {
    title: 'Early Payout',
    kind: 'ep'
  }
}`,...B.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  ...SlotTable,
  name: 'SlotExistingModule, Boosts',
  args: {
    title: 'Price boosts',
    kind: 'boost',
    count: 2
  }
}`,...F.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Stream filter and Long names toggles',
  parameters: {
    frame: 'free'
  },
  render: () => <StreamFilterList />,
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(canvasElement.querySelector('.iconbtn') as HTMLElement);
    await expect(canvasElement.querySelectorAll('.row')).toHaveLength(1);
  }
}`,...N.parameters?.docs?.source}}};const ne=["CompetitionHeader1X2","CompetitionHeaderDC","CompetitionHeaderYesNo","CompetitionHeaderOU","CompetitionHeaderNoSport","CompetitionHeaderTennis","CompetitionHeaderBasketball","CompetitionHeaderEsports","SportPage","SeeMoreBlock","SeeMoreButton","SectionTitles","FilterToggles","FilterToggleInteractive","QuickStatsFootball","QuickStatsTennis","QuickStatsBasketball","QuickStatsEsports","Watch","SlotTable","SlotEarlyPayout","SlotBoosts","StreamFilterAndNames"];export{d as CompetitionHeader1X2,k as CompetitionHeaderBasketball,u as CompetitionHeaderDC,w as CompetitionHeaderEsports,h as CompetitionHeaderNoSport,g as CompetitionHeaderOU,b as CompetitionHeaderTennis,S as CompetitionHeaderYesNo,C as FilterToggleInteractive,H as FilterToggles,T as QuickStatsBasketball,M as QuickStatsEsports,E as QuickStatsFootball,j as QuickStatsTennis,f as SectionTitles,v as SeeMoreBlock,x as SeeMoreButton,F as SlotBoosts,B as SlotEarlyPayout,m as SlotTable,y as SportPage,N as StreamFilterAndNames,P as Watch,ne as __namedExportsOrder,oe as default};
