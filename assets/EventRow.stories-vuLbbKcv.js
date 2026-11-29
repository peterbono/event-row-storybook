import{S as t,M as ae,j as e,u as ie,r as ee}from"./iframe-CGybt5mt.js";import{E as n,S as b,C as o,a as ce}from"./Headers-Bh22ByoO.js";import{Q as le}from"./Panels-TvBVlOK-.js";import"./preload-helper-PPVm8Dsz.js";import"./icons-CEUm0zy6.js";import"./OddsButton-zK9K06WY.js";const{expect:de,userEvent:me,within:oe}=__STORYBOOK_MODULE_TEST__,g=ae.ars,i=ae.bha,ke={title:"Components/EventRow",component:n,argTypes:{status:{description:"Status text; LIVE + minute, HT, or kick-off"},chip:{description:"Cause chip ≤ 16 characters. strong = inverted 3 s, then calm (neutral)"},suspended:{description:"One band across the odds group; reason ≤ 24 characters"},odds:{description:"number, null (unavailable, dash) or { lock: true } (single lock, padlock only)"},market:{control:"select",options:["1x2","dc","btts","ou"],description:"3-way: three 56 px buttons. 2-way: two 88 px buttons"},boosts:{control:{type:"number",min:0,max:9},description:"Boost count indicator; hidden in Italy"},earlyPayout:{description:"Early Payout indicator, never green; hidden in Italy"},scoreHighlight:{control:"inline-radio",options:[null,0,1],description:"Scoring team box, Fills/fill-score-highlight"},pressed:{description:"Info zone pressed (forced); ends 8 px before the odds"},kits:{description:"Official kit 16 px, empty reserved slot when none"},shortNames:{control:"boolean",description:"Long names toggle: off = full names with ellipsis (default), on = short names"},stream:{control:"boolean",description:"Live stream indicator; the list bar Stream filter keeps only these rows"},sport:{control:"inline-radio",options:["football","tennis","basketball","esports"],description:"Score slot, names, kits and odds layout follow the sport"},stacked:{description:"Basketball: Handicap | Total | Winner, lined buttons, home over away (row 144 px)"},tennis:{description:"Points · current-set games · sets won, white serve dot"},setsOpen:{description:"Set expand tab: earlier sets shown"},rounds:{description:"E-sports round score, secondary"}},decorators:[(a,s)=>e.jsx("div",{className:s.args.sport==="tennis"?"tn2":"",children:e.jsx(a,{})})],args:{home:g.home,away:g.away,status:g.st,live:!0,score:g.score,odds:g.o["1x2"],market:"1x2",kits:!0}},d={args:{home:i.home,away:i.away,status:i.st,live:!1,score:void 0,odds:i.o["1x2"]}},E={},L={name:"Live, cause chip strong",args:{chip:{text:"GOAL · ARS",strong:!0},scoreHighlight:0,stream:!0,boosts:2,earlyPayout:!0,movement:{0:"down",1:"up",2:"up"}}},B={name:"Live, cause chip calm",args:{chip:{text:"GOAL · ARS"},stream:!0,boosts:2,earlyPayout:!0}},w={name:"Suspended band with reason",args:{home:"Real Madrid",away:"Barcelona",status:"HT",score:[0,0],suspended:{reason:"VAR check: penalty review"},earlyPayout:!0}},k={args:{home:"FC Internazionale Milano",away:"Hellas Verona FC",status:"Sun 20:45",live:!1,score:void 0,odds:[{lock:!0},4.5,7]}},R={args:{home:"Sporting Kansas City",away:"Vancouver Whitecaps",status:"Sun 02:00",live:!1,score:void 0,odds:[2.05,3.5,null]}},C={name:"2-way market",args:{...d.args,market:"ou",odds:[1.9,1.9]}},I={args:{...d.args,favourite:!0,boosts:1,earlyPayout:!0}},v={name:"Indicators, priority rule",args:{status:"LIVE · 90+4'",chip:{text:"RED CARD · CHE"},favourite:!0,stream:!0,boosts:3,earlyPayout:!0,odds:[101,26,1.01]}},M={name:"Indicators, strong phase",args:{...v.args,chip:{text:"RED CARD · CHE",strong:!0}}},P={args:{scoreHighlight:0}},H={args:{pressed:!0}},j={args:{home:"Borussia Mönchengladbach",away:"Wolverhampton Wanderers",status:"Tomorrow 17:30",live:!1,score:void 0,odds:[2.1,3.4,3.25]}},O={args:{kits:!1}},A={args:{...d.args,selected:[0]},play:async({canvasElement:a})=>{const s=oe(a).getAllByRole("button",{pressed:!1});await me.click(s[s.length-1]),await de(oe(a).getAllByRole("button",{pressed:!0})).toHaveLength(2)}};function pe(a){const{t:s}=ie(),[r,S]=ee.useState({}),x=ee.useRef([]),re=()=>{x.current.forEach(clearTimeout),x.current=[],S({score:[1,1],status:"LIVE · 62'",odds:[1.9,3.4,4.8],chip:void 0,scoreHighlight:null,movement:{}});const T=(l,ne)=>x.current.push(window.setTimeout(ne,l));T(1e3,()=>S({score:[2,1],status:"LIVE · 63'",odds:[1.45,4.2,7.5],chip:{text:"GOAL · ARS",strong:!0},scoreHighlight:0,scoreRoll:{i:0,from:1},movement:{0:"down",1:"up",2:"up"}})),T(1460,()=>S(l=>({...l,scoreRoll:null}))),T(4e3,()=>S(l=>({...l,chip:{text:"GOAL · ARS"},scoreHighlight:null,movement:{}}))),T(1e4,()=>S(l=>({...l,chip:void 0})))};return ee.useEffect(()=>(re(),()=>x.current.forEach(clearTimeout)),[]),e.jsxs(e.Fragment,{children:[e.jsx(n,{...a,...r}),e.jsx("button",{className:"sbtn sb-replay",onClick:re,children:s("Replay")})]})}const W={name:"Goal replay",args:{stream:!0,boosts:2,earlyPayout:!0},render:a=>e.jsx(pe,{...a})},V={name:"In context, competition block",parameters:{frame:"free"},render:a=>e.jsxs("div",{style:{width:"var(--phone-w)",background:"var(--fills-fill-bg-secondary)"},children:[e.jsxs(b,{title:"Live",children:[e.jsx(o,{competition:"pl",children:e.jsx(n,{...a,chip:{text:"GOAL · ARS",strong:!0},scoreHighlight:0,stream:!0,boosts:2,earlyPayout:!0,movement:{0:"down",1:"up",2:"up"}})}),e.jsx(o,{competition:"laliga",children:e.jsx(n,{home:"Real Madrid",away:"Barcelona",status:"HT",live:!0,score:[0,0],suspended:{},earlyPayout:!0})})]}),e.jsx(b,{title:"Upcoming",children:e.jsx(o,{competition:"pl",children:e.jsx(n,{home:i.home,away:i.away,status:i.st,odds:i.o["1x2"],favourite:!0,boosts:1,earlyPayout:!0})})})]})},D={name:"With quick stats",render:a=>e.jsxs(e.Fragment,{children:[e.jsx(n,{...a}),e.jsx(le,{match:g})]})},h=t.t1,y=t.b1,u=t.e1,te=a=>({hcp:a.o.hcp,tot:a.o.tot,win:a.o.win}),m={name:"Tennis, live, sets collapsed",args:{sport:"tennis",home:h.home,away:h.away,status:h.st,live:!0,score:void 0,tennis:h.tscore,flags:["arg","chi"],stream:!0,boosts:1,odds:h.o.win,marketLabel:"Winner"}},U={name:"Tennis, sets expanded",args:{...m.args,setsOpen:!0}},G={name:"Tennis, upcoming, surname rule",args:{sport:"tennis",home:t.t6.home,away:t.t6.away,status:t.t6.st,live:!1,score:void 0,flags:["arg","esp"],odds:t.t6.o.win,marketLabel:"Winner"}},N={name:"Tennis, suspended (120 px band)",args:{...m.args,home:t.t2.home,away:t.t2.away,status:t.t2.st,tennis:t.t2.tscore,flags:["aus","esp"],stream:!1,boosts:0,suspended:{reason:"Medical time-out"}}},Q={name:"Tennis, lined buttons (Set Handicap)",args:{...m.args,odds:h.o.sh,marketLabel:"Set Handicap"}},c={name:"Basketball, stacked Handicap | Total | Winner",args:{sport:"basketball",home:y.home,away:y.away,status:y.st,live:!0,score:y.score,stream:!0,boosts:2,stacked:te(y)}},F={name:"Basketball, upcoming",args:{sport:"basketball",home:t.b3.home,away:t.b3.away,status:t.b3.st,live:!1,score:void 0,stacked:te(t.b3)}},_={name:"Basketball, suspended (2-row band)",args:{...c.args,home:t.b2.home,away:t.b2.away,status:t.b2.st,score:t.b2.score,stream:!1,boosts:0,suspended:{reason:"Video review"}}},f={name:"eSports, live, maps score",args:{sport:"esports",home:u.home,away:u.away,status:u.st,live:!0,score:u.score,rounds:u.rounds,stream:!0,odds:u.o.win,marketLabel:"Winner"}},K={name:"eSports, suspended",args:{...f.args,home:t.e2.home,away:t.e2.away,status:t.e2.st,score:t.e2.score,rounds:void 0,stream:!1,suspended:{reason:"Technical pause"}}},z={name:"Single lock on my selection",args:{...k.args,selected:[0]}},q={name:"Suspended band, my selection marked",args:{...w.args,selected:[2]}},Z={name:"Basketball chip, TIMEOUT (strong)",args:{...c.args,chip:{text:"TIMEOUT · ATL",strong:!0}}},Y={name:"Basketball chip, END OF Q3",args:{...c.args,status:"LIVE · 3rd Q 0:00",chip:{text:"END OF Q3"}}},J={name:"Basketball chip, VIDEO REVIEW",args:{...c.args,status:"LIVE · OT 2:10",score:[118,117],chip:{text:"VIDEO REVIEW"}}},se=(a,s={})=>{const r=ae[a];return e.jsx(n,{home:r.home,away:r.away,status:r.st,live:!!r.live,score:r.score,odds:r.o["1x2"],stream:r.stream,boosts:r.boosts,earlyPayout:r.ep,...s},a)},p=a=>{const s=t[a];return e.jsx(n,{sport:"tennis",home:s.home,away:s.away,status:s.st,live:!!s.live,tennis:s.tscore,flags:s.flags,odds:s.o.win,marketLabel:"Winner",stream:s.stream,boosts:s.boosts,suspended:s.susp?{reason:s.susp}:void 0},a)},ue=a=>{const s=t[a];return e.jsx(n,{sport:"basketball",home:s.home,away:s.away,status:s.st,live:!!s.live,score:s.score,stacked:te(s),stream:s.stream,boosts:s.boosts},a)},X={name:"Home, mixed list (sport sublines)",parameters:{frame:"free"},render:()=>e.jsxs("div",{style:{width:"var(--phone-w)",background:"var(--fills-fill-bg-secondary)"},children:[e.jsxs(b,{title:"Live",children:[e.jsx(o,{competition:"pl",children:se("ars")}),e.jsx(o,{competition:"atpch",sport:"tennis",market:"winner",children:p("t1")}),e.jsx(o,{competition:"nba",sport:"basketball",market:"stacked",children:ue("b1")})]}),e.jsxs(b,{title:"Upcoming",children:[e.jsxs(o,{competition:"pl",children:[se("bha",{favourite:!0}),se("avl")]}),e.jsxs(o,{competition:"atpch",sport:"tennis",market:"winner",children:[p("t3"),p("t6")]})]})]})},$={name:"Sport page, tennis (no subline)",parameters:{frame:"free"},render:()=>e.jsxs("div",{style:{width:"var(--phone-w)",background:"var(--fills-fill-bg-secondary)"},children:[e.jsx(ce,{sport:"tennis"}),e.jsxs("div",{className:"list sppage",style:{paddingBottom:0},children:[e.jsxs(b,{title:"Live",children:[e.jsx(o,{competition:"atpch",sport:"tennis",market:"winner",showSport:!1,children:p("t1")}),e.jsx(o,{competition:"itfw",sport:"tennis",market:"winner",showSport:!1,children:p("t2")})]}),e.jsx(b,{title:"Upcoming",children:e.jsxs(o,{competition:"atpch",sport:"tennis",market:"winner",showSport:!1,children:[p("t3"),p("t6")]})})]})]})};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Live, cause chip calm',
  args: {
    chip: {
      text: 'GOAL · ARS'
    },
    stream: true,
    boosts: 2,
    earlyPayout: true
  }
}`,...B.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    home: 'Sporting Kansas City',
    away: 'Vancouver Whitecaps',
    status: 'Sun 02:00',
    live: false,
    score: undefined,
    odds: [2.05, 3.50, null]
  }
}`,...R.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: '2-way market',
  args: {
    ...Prematch.args,
    market: 'ou',
    odds: [1.90, 1.90]
  }
}`,...C.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    ...Prematch.args,
    favourite: true,
    boosts: 1,
    earlyPayout: true
  }
}`,...I.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Indicators, strong phase',
  args: {
    ...IndicatorsPriority.args,
    chip: {
      text: 'RED CARD · CHE',
      strong: true
    }
  }
}`,...M.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    scoreHighlight: 0
  }
}`,...P.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    pressed: true
  }
}`,...H.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    home: 'Borussia Mönchengladbach',
    away: 'Wolverhampton Wanderers',
    status: 'Tomorrow 17:30',
    live: false,
    score: undefined,
    odds: [2.10, 3.40, 3.25]
  }
}`,...j.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    kits: false
  }
}`,...O.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Goal replay',
  args: {
    stream: true,
    boosts: 2,
    earlyPayout: true
  },
  render: a => <GoalReplay {...a} />
}`,...W.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...V.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'With quick stats',
  render: a => <><EventRow {...a} /><QuickStatsPanel match={ars} /></>
}`,...D.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Tennis, sets expanded',
  args: {
    ...TennisLive.args,
    setsOpen: true
  }
}`,...U.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Tennis, lined buttons (Set Handicap)',
  args: {
    ...TennisLive.args,
    odds: t1.o.sh as Lined[],
    marketLabel: 'Set Handicap'
  }
}`,...Q.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Single lock on my selection',
  args: {
    ...SingleLock.args,
    selected: [0]
  }
}`,...z.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Suspended band, my selection marked',
  args: {
    ...Suspended.args,
    selected: [2]
  }
}`,...q.parameters?.docs?.source}}};Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Basketball chip, TIMEOUT (strong)',
  args: {
    ...BasketballStacked.args,
    chip: {
      text: 'TIMEOUT · ATL',
      strong: true
    }
  }
}`,...Z.parameters?.docs?.source}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Basketball chip, END OF Q3',
  args: {
    ...BasketballStacked.args,
    status: 'LIVE · 3rd Q 0:00',
    chip: {
      text: 'END OF Q3'
    }
  }
}`,...Y.parameters?.docs?.source}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Basketball chip, VIDEO REVIEW',
  args: {
    ...BasketballStacked.args,
    status: 'LIVE · OT 2:10',
    score: [118, 117],
    chip: {
      text: 'VIDEO REVIEW'
    }
  }
}`,...J.parameters?.docs?.source}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}};const ve=["Prematch","Live","LiveChipStrong","LiveChipCalm","Suspended","SingleLock","UnavailableOutcome","TwoWay","Indicators","IndicatorsPriority","IndicatorsStrongPhase","ScoreHighlight","InfoZonePressed","LongNames","NoKits","Selected","GoalReplayStory","InContext","WithQuickStats","TennisLive","TennisSetsOpen","TennisUpcoming","TennisSuspended","TennisLined","BasketballStacked","BasketballUpcoming","BasketballSuspended","EsportsLive","EsportsSuspended","SelectedLock","SuspendedWithSelection","BasketballTimeout","BasketballEndQ3","BasketballVideoReview","HomeMixed","SportPageTennis"];export{Y as BasketballEndQ3,c as BasketballStacked,_ as BasketballSuspended,Z as BasketballTimeout,F as BasketballUpcoming,J as BasketballVideoReview,f as EsportsLive,K as EsportsSuspended,W as GoalReplayStory,X as HomeMixed,V as InContext,I as Indicators,v as IndicatorsPriority,M as IndicatorsStrongPhase,H as InfoZonePressed,E as Live,B as LiveChipCalm,L as LiveChipStrong,j as LongNames,O as NoKits,d as Prematch,P as ScoreHighlight,A as Selected,z as SelectedLock,k as SingleLock,$ as SportPageTennis,w as Suspended,q as SuspendedWithSelection,Q as TennisLined,m as TennisLive,U as TennisSetsOpen,N as TennisSuspended,G as TennisUpcoming,C as TwoWay,R as UnavailableOutcome,D as WithQuickStats,ve as __namedExportsOrder,ke as default};
