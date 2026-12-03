import{S as t,M as ce,j as s,u as pe,r as ne}from"./iframe-DGZIWn6W.js";import{E as i,S as v,C as o,a as ge}from"./Headers-RPBjgRN-.js";import{Q as he}from"./Panels-DoYM6_RR.js";import"./preload-helper-PPVm8Dsz.js";import"./icons-Z81Pt94H.js";import"./OddsButton-CDmIVSkQ.js";const{expect:c,userEvent:be,within:me}=__STORYBOOK_MODULE_TEST__,y=ce.ars,l=ce.bha,Be={title:"Components/EventRow",component:i,argTypes:{status:{description:"Status text; LIVE + minute, HT, or kick-off"},chip:{description:"Cause chip ≤ 16 characters. strong = inverted 3 s, then calm (neutral)"},suspended:{description:"One band across the odds group; reason ≤ 24 characters"},odds:{description:"number, null (unavailable, dash) or { lock: true } (single lock, padlock only)"},market:{control:"select",options:["1x2","dc","btts","ou"],description:"3-way: three 56 px buttons. 2-way: two 88 px buttons"},boosts:{control:{type:"number",min:0,max:9},description:"Boost count indicator; hidden in Italy"},earlyPayout:{description:"Early Payout indicator, never green; hidden in Italy"},goldenSub:{control:"boolean",description:"Golden Sub indicator (official BetMGM pictogram, Icons/icon-secondary, never gold): 5th and last before the status, first hidden by the density rule, in the strong phase and in Italy; “Golden Sub available” in the row name"},scoreHighlight:{control:"inline-radio",options:[null,0,1],description:"Scoring team box, Fills/fill-score-highlight"},pressed:{description:"Info zone pressed (forced); ends 8 px before the odds"},kits:{description:"Official kit 16 px, empty reserved slot when none"},shortNames:{control:"boolean",description:"Long names toggle: off = full names with ellipsis (default), on = short names"},stream:{control:"boolean",description:"Live stream indicator; the list bar Stream filter keeps only these rows"},sport:{control:"inline-radio",options:["football","tennis","basketball","esports"],description:"Score slot, names, kits and odds layout follow the sport"},stacked:{description:"Basketball: Handicap | Total | Winner, lined buttons, home over away (row 144 px)"},tennis:{description:"Points · current-set games · sets won, white serve dot"},setsOpen:{description:"Set expand tab: earlier sets shown"},rounds:{description:"E-sports round score, secondary"}},decorators:[(a,e)=>s.jsx("div",{className:e.args.sport==="tennis"?"tn2":"",children:s.jsx(a,{})})],args:{home:y.home,away:y.away,status:y.st,live:!0,score:y.score,odds:y.o["1x2"],market:"1x2",kits:!0}},d={args:{home:l.home,away:l.away,status:l.st,live:!1,score:void 0,odds:l.o["1x2"]}},E={},L={name:"Live, cause chip strong",args:{chip:{text:"GOAL · ARS",strong:!0},scoreHighlight:0,stream:!0,boosts:2,earlyPayout:!0,movement:{0:"down",1:"up",2:"up"}}},R={name:"Live, cause chip calm",args:{chip:{text:"GOAL · ARS"},stream:!0,boosts:2,earlyPayout:!0}},f={name:"Suspended band with reason",args:{home:"Real Madrid",away:"Barcelona",status:"HT",score:[0,0],suspended:{reason:"VAR check: penalty review"},earlyPayout:!0}},x={args:{home:"FC Internazionale Milano",away:"Hellas Verona FC",status:"Sun 20:45",live:!1,score:void 0,odds:[{lock:!0},4.5,7]}},C={args:{home:"Sporting Kansas City",away:"Vancouver Whitecaps",status:"Sun 02:00",live:!1,score:void 0,odds:[2.05,3.5,null]}},P={name:"2-way market",args:{...d.args,market:"ou",odds:[1.9,1.9]}},I={args:{...d.args,favourite:!0,boosts:1,earlyPayout:!0}},p={name:"Indicators, priority rule",args:{status:"LIVE · 90+4'",chip:{text:"RED CARD · CHE"},favourite:!0,stream:!0,boosts:3,earlyPayout:!0,odds:[101,26,1.01]}},M={name:"Golden Sub, Premier League pre-match",args:{...d.args,favourite:!0,boosts:1,earlyPayout:!0,goldenSub:!0},play:async({canvasElement:a})=>{const e=a.querySelector(".row"),r=e.querySelector(".ind.gsi");await c(r.getAttribute("aria-label")).toBe("Golden Sub available"),await c([...e.querySelectorAll(".inds .ind")].map(n=>n.classList[1]).join(">")).toBe("star>bst>epi>gsi"),await c(e.getAttribute("aria-label")).toMatch(/, Early Payout available, Golden Sub available$/)}},G={name:"Golden Sub, live calm",args:{stream:!0,boosts:2,earlyPayout:!0,goldenSub:!0}},A={name:"Golden Sub, worst case (hidden first)",args:{...p.args,goldenSub:!0},play:async({canvasElement:a})=>{const e=a.querySelector(".row"),r=e.querySelector(".status"),n=r.getBoundingClientRect().width;await new Promise(b=>setTimeout(b,50)),n<400&&(await c(r.classList.contains("nogs")).toBe(!0),await c(r.classList.contains("noep")).toBe(!1)),await c(e.getAttribute("aria-label")).toMatch(/Golden Sub available$/)}},H={name:"Golden Sub, strong phase",args:{...p.args,goldenSub:!0,chip:{text:"RED CARD · CHE",strong:!0}}},j={name:"Golden Sub, Italy (hidden with the promos)",globals:{market:"IT"},args:{stream:!0,boosts:2,earlyPayout:!0,goldenSub:!0},play:async({canvasElement:a})=>{const e=a.querySelector(".row");await c(e.querySelector(".ind.gsi")).toBeNull(),await c(e.getAttribute("aria-label")||"").not.toMatch(/Golden Sub/)}},O={name:"Indicators, strong phase",args:{...p.args,chip:{text:"RED CARD · CHE",strong:!0}}},W={args:{scoreHighlight:0}},V={args:{pressed:!0}},D={args:{home:"Borussia Mönchengladbach",away:"Wolverhampton Wanderers",status:"Tomorrow 17:30",live:!1,score:void 0,odds:[2.1,3.4,3.25]}},U={args:{kits:!1}},q={args:{...d.args,selected:[0]},play:async({canvasElement:a})=>{const e=me(a).getAllByRole("button",{pressed:!1});await be.click(e[e.length-1]),await c(me(a).getAllByRole("button",{pressed:!0})).toHaveLength(2)}};function Se(a){const{t:e}=pe(),[r,n]=ne.useState({}),b=ne.useRef([]),de=()=>{b.current.forEach(clearTimeout),b.current=[],n({score:[1,1],status:"LIVE · 62'",odds:[1.9,3.4,4.8],chip:void 0,scoreHighlight:null,movement:{}});const B=(u,ue)=>b.current.push(window.setTimeout(ue,u));B(1e3,()=>n({score:[2,1],status:"LIVE · 63'",odds:[1.45,4.2,7.5],chip:{text:"GOAL · ARS",strong:!0},scoreHighlight:0,scoreRoll:{i:0,from:1},movement:{0:"down",1:"up",2:"up"}})),B(1460,()=>n(u=>({...u,scoreRoll:null}))),B(4e3,()=>n(u=>({...u,chip:{text:"GOAL · ARS"},scoreHighlight:null,movement:{}}))),B(1e4,()=>n(u=>({...u,chip:void 0})))};return ne.useEffect(()=>(de(),()=>b.current.forEach(clearTimeout)),[]),s.jsxs(s.Fragment,{children:[s.jsx(i,{...a,...r}),s.jsx("button",{className:"sbtn sb-replay",onClick:de,children:e("Replay")})]})}const N={name:"Goal replay",args:{stream:!0,boosts:2,earlyPayout:!0},render:a=>s.jsx(Se,{...a})},Q={name:"In context, competition block",parameters:{frame:"free"},render:a=>s.jsxs("div",{style:{width:"var(--phone-w)",background:"var(--fills-fill-bg-secondary)"},children:[s.jsxs(v,{title:"Live",children:[s.jsx(o,{competition:"pl",children:s.jsx(i,{...a,chip:{text:"GOAL · ARS",strong:!0},scoreHighlight:0,stream:!0,boosts:2,earlyPayout:!0,movement:{0:"down",1:"up",2:"up"}})}),s.jsx(o,{competition:"laliga",children:s.jsx(i,{home:"Real Madrid",away:"Barcelona",status:"HT",live:!0,score:[0,0],suspended:{},earlyPayout:!0})})]}),s.jsx(v,{title:"Upcoming",children:s.jsx(o,{competition:"pl",children:s.jsx(i,{home:l.home,away:l.away,status:l.st,odds:l.o["1x2"],favourite:!0,boosts:1,earlyPayout:!0})})})]})},F={name:"With quick stats",render:a=>s.jsxs(s.Fragment,{children:[s.jsx(i,{...a}),s.jsx(he,{match:y})]})},w=t.t1,k=t.b1,S=t.e1,le=a=>({hcp:a.o.hcp,tot:a.o.tot,win:a.o.win}),g={name:"Tennis, live, sets collapsed",args:{sport:"tennis",home:w.home,away:w.away,status:w.st,live:!0,score:void 0,tennis:w.tscore,flags:["arg","chi"],stream:!0,boosts:1,odds:w.o.win,marketLabel:"Winner"}},_={name:"Tennis, sets expanded",args:{...g.args,setsOpen:!0}},K={name:"Tennis, upcoming, surname rule",args:{sport:"tennis",home:t.t6.home,away:t.t6.away,status:t.t6.st,live:!1,score:void 0,flags:["arg","esp"],odds:t.t6.o.win,marketLabel:"Winner"}},$={name:"Tennis, suspended (120 px band)",args:{...g.args,home:t.t2.home,away:t.t2.away,status:t.t2.st,tennis:t.t2.tscore,flags:["aus","esp"],stream:!1,boosts:0,suspended:{reason:"Medical time-out"}}},z={name:"Tennis, lined buttons (Set Handicap)",args:{...g.args,odds:w.o.sh,marketLabel:"Set Handicap"}},m={name:"Basketball, stacked Handicap | Total | Winner",args:{sport:"basketball",home:k.home,away:k.away,status:k.st,live:!0,score:k.score,stream:!0,boosts:2,stacked:le(k)}},Z={name:"Basketball, upcoming",args:{sport:"basketball",home:t.b3.home,away:t.b3.away,status:t.b3.st,live:!1,score:void 0,stacked:le(t.b3)}},Y={name:"Basketball, suspended (2-row band)",args:{...m.args,home:t.b2.home,away:t.b2.away,status:t.b2.st,score:t.b2.score,stream:!1,boosts:0,suspended:{reason:"Video review"}}},T={name:"eSports, live, maps score",args:{sport:"esports",home:S.home,away:S.away,status:S.st,live:!0,score:S.score,rounds:S.rounds,stream:!0,odds:S.o.win,marketLabel:"Winner"}},J={name:"eSports, suspended",args:{...T.args,home:t.e2.home,away:t.e2.away,status:t.e2.st,score:t.e2.score,rounds:void 0,stream:!1,suspended:{reason:"Technical pause"}}},X={name:"Single lock on my selection",args:{...x.args,selected:[0]}},ee={name:"Suspended band, my selection marked",args:{...f.args,selected:[2]}},se={name:"Basketball chip, TIMEOUT (strong)",args:{...m.args,chip:{text:"TIMEOUT · ATL",strong:!0}}},ae={name:"Basketball chip, END OF Q3",args:{...m.args,status:"LIVE · 3rd Q 0:00",chip:{text:"END OF Q3"}}},te={name:"Basketball chip, VIDEO REVIEW",args:{...m.args,status:"LIVE · OT 2:10",score:[118,117],chip:{text:"VIDEO REVIEW"}}},ie=(a,e={})=>{const r=ce[a];return s.jsx(i,{home:r.home,away:r.away,status:r.st,live:!!r.live,score:r.score,odds:r.o["1x2"],stream:r.stream,boosts:r.boosts,earlyPayout:r.ep,...e},a)},h=a=>{const e=t[a];return s.jsx(i,{sport:"tennis",home:e.home,away:e.away,status:e.st,live:!!e.live,tennis:e.tscore,flags:e.flags,odds:e.o.win,marketLabel:"Winner",stream:e.stream,boosts:e.boosts,suspended:e.susp?{reason:e.susp}:void 0},a)},ye=a=>{const e=t[a];return s.jsx(i,{sport:"basketball",home:e.home,away:e.away,status:e.st,live:!!e.live,score:e.score,stacked:le(e),stream:e.stream,boosts:e.boosts},a)},re={name:"Home, mixed list (sport sublines)",parameters:{frame:"free"},render:()=>s.jsxs("div",{style:{width:"var(--phone-w)",background:"var(--fills-fill-bg-secondary)"},children:[s.jsxs(v,{title:"Live",children:[s.jsx(o,{competition:"pl",children:ie("ars")}),s.jsx(o,{competition:"atpch",sport:"tennis",market:"winner",children:h("t1")}),s.jsx(o,{competition:"nba",sport:"basketball",market:"stacked",children:ye("b1")})]}),s.jsxs(v,{title:"Upcoming",children:[s.jsxs(o,{competition:"pl",children:[ie("bha",{favourite:!0}),ie("avl")]}),s.jsxs(o,{competition:"atpch",sport:"tennis",market:"winner",children:[h("t3"),h("t6")]})]})]})},oe={name:"Sport page, tennis (no subline)",parameters:{frame:"free"},render:()=>s.jsxs("div",{style:{width:"var(--phone-w)",background:"var(--fills-fill-bg-secondary)"},children:[s.jsx(ge,{sport:"tennis"}),s.jsxs("div",{className:"list sppage",style:{paddingBottom:0},children:[s.jsxs(v,{title:"Live",children:[s.jsx(o,{competition:"atpch",sport:"tennis",market:"winner",showSport:!1,children:h("t1")}),s.jsx(o,{competition:"itfw",sport:"tennis",market:"winner",showSport:!1,children:h("t2")})]}),s.jsx(v,{title:"Upcoming",children:s.jsxs(o,{competition:"atpch",sport:"tennis",market:"winner",showSport:!1,children:[h("t3"),h("t6")]})})]})]})};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    home: bha.home,
    away: bha.away,
    status: bha.st,
    live: false,
    score: undefined,
    odds: bha.o['1x2'] as number[]
  }
}`,...d.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:"{}",...E.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Live, cause chip strong',
  args: {
    chip: {
      text: 'GOAL · ARS',
      strong: true
    },
    scoreHighlight: 0,
    stream: true,
    boosts: 2,
    earlyPayout: true,
    movement: {
      0: 'down',
      1: 'up',
      2: 'up'
    }
  }
}`,...L.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Live, cause chip calm',
  args: {
    chip: {
      text: 'GOAL · ARS'
    },
    stream: true,
    boosts: 2,
    earlyPayout: true
  }
}`,...R.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Suspended band with reason',
  args: {
    home: 'Real Madrid',
    away: 'Barcelona',
    status: 'HT',
    score: [0, 0],
    suspended: {
      reason: 'VAR check: penalty review'
    },
    earlyPayout: true
  }
}`,...f.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    home: 'FC Internazionale Milano',
    away: 'Hellas Verona FC',
    status: 'Sun 20:45',
    live: false,
    score: undefined,
    odds: [{
      lock: true
    }, 4.50, 7.00]
  }
}`,...x.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    home: 'Sporting Kansas City',
    away: 'Vancouver Whitecaps',
    status: 'Sun 02:00',
    live: false,
    score: undefined,
    odds: [2.05, 3.50, null]
  }
}`,...C.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: '2-way market',
  args: {
    ...Prematch.args,
    market: 'ou',
    odds: [1.90, 1.90]
  }
}`,...P.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    ...Prematch.args,
    favourite: true,
    boosts: 1,
    earlyPayout: true
  }
}`,...I.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Indicators, priority rule',
  args: {
    status: "LIVE · 90+4'",
    chip: {
      text: 'RED CARD · CHE'
    },
    favourite: true,
    stream: true,
    boosts: 3,
    earlyPayout: true,
    odds: [101, 26, 1.01]
  }
}`,...p.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Golden Sub, Premier League pre-match',
  args: {
    ...Prematch.args,
    favourite: true,
    boosts: 1,
    earlyPayout: true,
    goldenSub: true
  },
  play: async ({
    canvasElement
  }) => {
    const row = canvasElement.querySelector('.row')!,
      gs = row.querySelector('.ind.gsi')!;
    await expect(gs.getAttribute('aria-label')).toBe('Golden Sub available');
    await expect([...row.querySelectorAll('.inds .ind')].map(i => i.classList[1]).join('>')).toBe('star>bst>epi>gsi');
    await expect(row.getAttribute('aria-label')).toMatch(/, Early Payout available, Golden Sub available$/);
  }
}`,...M.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Golden Sub, live calm',
  args: {
    stream: true,
    boosts: 2,
    earlyPayout: true,
    goldenSub: true
  }
}`,...G.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Golden Sub, worst case (hidden first)',
  args: {
    ...IndicatorsPriority.args,
    goldenSub: true
  },
  play: async ({
    canvasElement
  }) => {
    const row = canvasElement.querySelector('.row')!,
      st = row.querySelector('.status')!,
      w = st.getBoundingClientRect().width;
    await new Promise(r => setTimeout(r, 50));
    // 360 and 375: Golden Sub is the only indicator that gives way; 414: everything fits
    if (w < 400) {
      await expect(st.classList.contains('nogs')).toBe(true);
      await expect(st.classList.contains('noep')).toBe(false);
    }
    await expect(row.getAttribute('aria-label')).toMatch(/Golden Sub available$/);
  }
}`,...A.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Golden Sub, strong phase',
  args: {
    ...IndicatorsPriority.args,
    goldenSub: true,
    chip: {
      text: 'RED CARD · CHE',
      strong: true
    }
  }
}`,...H.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Golden Sub, Italy (hidden with the promos)',
  globals: {
    market: 'IT'
  },
  args: {
    stream: true,
    boosts: 2,
    earlyPayout: true,
    goldenSub: true
  },
  play: async ({
    canvasElement
  }) => {
    const row = canvasElement.querySelector('.row')!;
    await expect(row.querySelector('.ind.gsi')).toBeNull();
    await expect(row.getAttribute('aria-label') || '').not.toMatch(/Golden Sub/);
  }
}`,...j.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Indicators, strong phase',
  args: {
    ...IndicatorsPriority.args,
    chip: {
      text: 'RED CARD · CHE',
      strong: true
    }
  }
}`,...O.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    scoreHighlight: 0
  }
}`,...W.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    pressed: true
  }
}`,...V.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    home: 'Borussia Mönchengladbach',
    away: 'Wolverhampton Wanderers',
    status: 'Tomorrow 17:30',
    live: false,
    score: undefined,
    odds: [2.10, 3.40, 3.25]
  }
}`,...D.parameters?.docs?.source}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    kits: false
  }
}`,...U.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    ...Prematch.args,
    selected: [0]
  },
  play: async ({
    canvasElement
  }) => {
    const btns = within(canvasElement).getAllByRole('button', {
      pressed: false
    });
    await userEvent.click(btns[btns.length - 1]);
    await expect(within(canvasElement).getAllByRole('button', {
      pressed: true
    })).toHaveLength(2);
  }
}`,...q.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Goal replay',
  args: {
    stream: true,
    boosts: 2,
    earlyPayout: true
  },
  render: a => <GoalReplay {...a} />
}`,...N.parameters?.docs?.source}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'In context, competition block',
  parameters: {
    frame: 'free'
  },
  render: a => <div style={{
    width: 'var(--phone-w)',
    background: 'var(--fills-fill-bg-secondary)'
  }}>
    <SectionTitle title="Live">
      <CompetitionBlock competition="pl"><EventRow {...a} chip={{
          text: 'GOAL · ARS',
          strong: true
        }} scoreHighlight={0} stream boosts={2} earlyPayout movement={{
          0: 'down',
          1: 'up',
          2: 'up'
        }} /></CompetitionBlock>
      <CompetitionBlock competition="laliga"><EventRow home="Real Madrid" away="Barcelona" status="HT" live score={[0, 0]} suspended={{}} earlyPayout /></CompetitionBlock>
    </SectionTitle>
    <SectionTitle title="Upcoming">
      <CompetitionBlock competition="pl"><EventRow home={bha.home} away={bha.away} status={bha.st} odds={bha.o['1x2'] as number[]} favourite boosts={1} earlyPayout /></CompetitionBlock>
    </SectionTitle>
  </div>
}`,...Q.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'With quick stats',
  render: a => <><EventRow {...a} /><QuickStatsPanel match={ars} /></>
}`,...F.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Tennis, live, sets collapsed',
  args: {
    sport: 'tennis',
    home: t1.home,
    away: t1.away,
    status: t1.st,
    live: true,
    score: undefined,
    tennis: t1.tscore,
    flags: ['arg', 'chi'],
    stream: true,
    boosts: 1,
    odds: t1.o.win as number[],
    marketLabel: 'Winner'
  }
}`,...g.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Tennis, sets expanded',
  args: {
    ...TennisLive.args,
    setsOpen: true
  }
}`,..._.parameters?.docs?.source}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Tennis, upcoming, surname rule',
  args: {
    sport: 'tennis',
    home: SM.t6.home,
    away: SM.t6.away,
    status: SM.t6.st,
    live: false,
    score: undefined,
    flags: ['arg', 'esp'],
    odds: SM.t6.o.win as number[],
    marketLabel: 'Winner'
  }
}`,...K.parameters?.docs?.source}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Tennis, suspended (120 px band)',
  args: {
    ...TennisLive.args,
    home: SM.t2.home,
    away: SM.t2.away,
    status: SM.t2.st,
    tennis: SM.t2.tscore,
    flags: ['aus', 'esp'],
    stream: false,
    boosts: 0,
    suspended: {
      reason: 'Medical time-out'
    }
  }
}`,...$.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Tennis, lined buttons (Set Handicap)',
  args: {
    ...TennisLive.args,
    odds: t1.o.sh as Lined[],
    marketLabel: 'Set Handicap'
  }
}`,...z.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Basketball, stacked Handicap | Total | Winner',
  args: {
    sport: 'basketball',
    home: b1.home,
    away: b1.away,
    status: b1.st,
    live: true,
    score: b1.score,
    stream: true,
    boosts: 2,
    stacked: st(b1)
  }
}`,...m.parameters?.docs?.source}}};Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Basketball, upcoming',
  args: {
    sport: 'basketball',
    home: SM.b3.home,
    away: SM.b3.away,
    status: SM.b3.st,
    live: false,
    score: undefined,
    stacked: st(SM.b3)
  }
}`,...Z.parameters?.docs?.source}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Basketball, suspended (2-row band)',
  args: {
    ...BasketballStacked.args,
    home: SM.b2.home,
    away: SM.b2.away,
    status: SM.b2.st,
    score: SM.b2.score,
    stream: false,
    boosts: 0,
    suspended: {
      reason: 'Video review'
    }
  }
}`,...Y.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'eSports, live, maps score',
  args: {
    sport: 'esports',
    home: e1.home,
    away: e1.away,
    status: e1.st,
    live: true,
    score: e1.score,
    rounds: e1.rounds,
    stream: true,
    odds: e1.o.win as number[],
    marketLabel: 'Winner'
  }
}`,...T.parameters?.docs?.source}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'eSports, suspended',
  args: {
    ...EsportsLive.args,
    home: SM.e2.home,
    away: SM.e2.away,
    status: SM.e2.st,
    score: SM.e2.score,
    rounds: undefined,
    stream: false,
    suspended: {
      reason: 'Technical pause'
    }
  }
}`,...J.parameters?.docs?.source}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Single lock on my selection',
  args: {
    ...SingleLock.args,
    selected: [0]
  }
}`,...X.parameters?.docs?.source}}};ee.parameters={...ee.parameters,docs:{...ee.parameters?.docs,source:{originalSource:`{
  name: 'Suspended band, my selection marked',
  args: {
    ...Suspended.args,
    selected: [2]
  }
}`,...ee.parameters?.docs?.source}}};se.parameters={...se.parameters,docs:{...se.parameters?.docs,source:{originalSource:`{
  name: 'Basketball chip, TIMEOUT (strong)',
  args: {
    ...BasketballStacked.args,
    chip: {
      text: 'TIMEOUT · ATL',
      strong: true
    }
  }
}`,...se.parameters?.docs?.source}}};ae.parameters={...ae.parameters,docs:{...ae.parameters?.docs,source:{originalSource:`{
  name: 'Basketball chip, END OF Q3',
  args: {
    ...BasketballStacked.args,
    status: 'LIVE · 3rd Q 0:00',
    chip: {
      text: 'END OF Q3'
    }
  }
}`,...ae.parameters?.docs?.source}}};te.parameters={...te.parameters,docs:{...te.parameters?.docs,source:{originalSource:`{
  name: 'Basketball chip, VIDEO REVIEW',
  args: {
    ...BasketballStacked.args,
    status: 'LIVE · OT 2:10',
    score: [118, 117],
    chip: {
      text: 'VIDEO REVIEW'
    }
  }
}`,...te.parameters?.docs?.source}}};re.parameters={...re.parameters,docs:{...re.parameters?.docs,source:{originalSource:`{
  name: 'Home, mixed list (sport sublines)',
  parameters: {
    frame: 'free'
  },
  render: () => <div style={{
    width: 'var(--phone-w)',
    background: 'var(--fills-fill-bg-secondary)'
  }}>
    <SectionTitle title="Live">
      <CompetitionBlock competition="pl">{fbRow('ars')}</CompetitionBlock>
      <CompetitionBlock competition="atpch" sport="tennis" market="winner">{tnRow('t1')}</CompetitionBlock>
      <CompetitionBlock competition="nba" sport="basketball" market="stacked">{bbRow('b1')}</CompetitionBlock>
    </SectionTitle>
    <SectionTitle title="Upcoming">
      <CompetitionBlock competition="pl">{fbRow('bha', {
          favourite: true
        })}{fbRow('avl')}</CompetitionBlock>
      <CompetitionBlock competition="atpch" sport="tennis" market="winner">{tnRow('t3')}{tnRow('t6')}</CompetitionBlock>
    </SectionTitle>
  </div>
}`,...re.parameters?.docs?.source}}};oe.parameters={...oe.parameters,docs:{...oe.parameters?.docs,source:{originalSource:`{
  name: 'Sport page, tennis (no subline)',
  parameters: {
    frame: 'free'
  },
  render: () => <div style={{
    width: 'var(--phone-w)',
    background: 'var(--fills-fill-bg-secondary)'
  }}><SportPageHeader sport="tennis" />
    <div className="list sppage" style={{
      paddingBottom: 0
    }}>
      <SectionTitle title="Live"><CompetitionBlock competition="atpch" sport="tennis" market="winner" showSport={false}>{tnRow('t1')}</CompetitionBlock><CompetitionBlock competition="itfw" sport="tennis" market="winner" showSport={false}>{tnRow('t2')}</CompetitionBlock></SectionTitle>
      <SectionTitle title="Upcoming"><CompetitionBlock competition="atpch" sport="tennis" market="winner" showSport={false}>{tnRow('t3')}{tnRow('t6')}</CompetitionBlock></SectionTitle>
    </div></div>
}`,...oe.parameters?.docs?.source}}};const Ee=["Prematch","Live","LiveChipStrong","LiveChipCalm","Suspended","SingleLock","UnavailableOutcome","TwoWay","Indicators","IndicatorsPriority","GoldenSub","GoldenSubLive","GoldenSubWorstCase","GoldenSubStrongPhase","GoldenSubItaly","IndicatorsStrongPhase","ScoreHighlight","InfoZonePressed","LongNames","NoKits","Selected","GoalReplayStory","InContext","WithQuickStats","TennisLive","TennisSetsOpen","TennisUpcoming","TennisSuspended","TennisLined","BasketballStacked","BasketballUpcoming","BasketballSuspended","EsportsLive","EsportsSuspended","SelectedLock","SuspendedWithSelection","BasketballTimeout","BasketballEndQ3","BasketballVideoReview","HomeMixed","SportPageTennis"];export{ae as BasketballEndQ3,m as BasketballStacked,Y as BasketballSuspended,se as BasketballTimeout,Z as BasketballUpcoming,te as BasketballVideoReview,T as EsportsLive,J as EsportsSuspended,N as GoalReplayStory,M as GoldenSub,j as GoldenSubItaly,G as GoldenSubLive,H as GoldenSubStrongPhase,A as GoldenSubWorstCase,re as HomeMixed,Q as InContext,I as Indicators,p as IndicatorsPriority,O as IndicatorsStrongPhase,V as InfoZonePressed,E as Live,R as LiveChipCalm,L as LiveChipStrong,D as LongNames,U as NoKits,d as Prematch,W as ScoreHighlight,q as Selected,X as SelectedLock,x as SingleLock,oe as SportPageTennis,f as Suspended,ee as SuspendedWithSelection,z as TennisLined,g as TennisLive,_ as TennisSetsOpen,$ as TennisSuspended,K as TennisUpcoming,P as TwoWay,C as UnavailableOutcome,F as WithQuickStats,Ee as __namedExportsOrder,Be as default};
