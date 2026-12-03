import{j as r,S as T,M as I,L as n,u as K,r as u}from"./iframe-DGZIWn6W.js";import{C as j,E as B,F as P}from"./Headers-RPBjgRN-.js";import"./preload-helper-PPVm8Dsz.js";import"./icons-Z81Pt94H.js";import"./OddsButton-CDmIVSkQ.js";const s={leadMs:1e3,chipMs:3e3,boldMs:3e3,lockMs:1500,calmMs:6e3,moveMs:3e3},w=[{lock:!0},{lock:!0}];function C({initial:e,steps:o,sport:i}){const{t:c}=K(),[l,k]=u.useState(e),p=u.useRef([]),g=()=>{p.current.forEach(clearTimeout),p.current=[],k(e);for(const[t,A]of o)p.current.push(window.setTimeout(()=>k(d=>A(d)),t))};return u.useEffect(()=>(g(),()=>p.current.forEach(clearTimeout)),[]),r.jsxs("div",{style:{width:"var(--phone-w)",background:"var(--fills-fill-bg-secondary)"},children:[l.rows.map((t,A)=>{const d=t.sport||"football";return r.jsx(j,{competition:d==="tennis"?"atpch":d==="basketball"?"nba":d==="esports"?"cs2":"pl",sport:t.sport,market:d==="basketball"?"stacked":d!=="football"?"winner":t.market||"1x2",children:r.jsx(B,{...t})},A)}),r.jsx("button",{className:"sbtn sb-replay",onClick:g,"data-sport":i,children:c("Replay")})]})}const a=(e,o)=>i=>({rows:i.rows.map((c,l)=>l===e?{...c,...o}:c)}),h=e=>o=>({rows:o.rows.map(i=>({...i,...e}))}),E=(e,o)=>[[e+s.boldMs,h({scoreHighlight:null,scoreRoll:null})],...o?[[e+s.chipMs,h({chip:{text:o}})],[e+s.chipMs+s.calmMs,h({chip:void 0})]]:[],[e+s.moveMs,h({movement:{}})]],z={title:"Components/Score change",parameters:{frame:"free",docs:{description:{component:"Lead 1 s, chip strong 3 s → calm → cleared, highlight 3 s, line markets locked 1.5 s, winner wedges 3 s."}}}},O=I.ars,y={home:O.home,away:O.away,status:"LIVE · 62'",live:!0,score:[1,1],stream:!0,odds:[1.9,3.4,4.8]},S={render:()=>r.jsx(C,{sport:"football",initial:{rows:[y,{...y,market:"ou",odds:[1.8,2]}]},steps:[[s.leadMs,e=>({rows:[{...e.rows[0],score:[2,1],status:"LIVE · 63'",scoreHighlight:0,scoreRoll:{i:0,from:1},chip:{text:"GOAL · ARS",strong:!0},odds:[1.45,4.2,7.5],movement:{0:"down",1:"up",2:"up"}},{...e.rows[1],score:[2,1],status:"LIVE · 63'",scoreHighlight:0,chip:{text:"GOAL · ARS",strong:!0},odds:w}]})],[s.leadMs+460,h({scoreRoll:null})],[s.leadMs+s.lockMs,a(1,{odds:[1.53,2.5],movement:{1:"down",2:"up"}})],...E(s.leadMs,"GOAL · ARS")]})},M=T.t1,_={...M.tscore,p:["30","40"]},R={sport:"tennis",home:M.home,away:M.away,status:M.st,live:!0,tennis:_,flags:["arg","chi"],stream:!0,odds:M.o.win,marketLabel:"Winner"},b={render:()=>r.jsx(C,{sport:"tennis",initial:{rows:[R,{...R,odds:[n(1.8,"-3.5"),n(2,"+3.5")],marketLabel:"Game Handicap"}]},steps:[[s.leadMs,e=>{const o={..._,g:[3,3],p:["0","0"],srv:1};return{rows:[{...e.rows[0],tennis:o,scoreHighlight:1,chip:{text:"BREAK · TABILO",strong:!0},odds:[1.53,2.5],movement:{1:"up",2:"down"}},{...e.rows[1],tennis:o,scoreHighlight:1,chip:{text:"BREAK · TABILO",strong:!0},odds:w}]}}],[s.leadMs+s.lockMs,a(1,{odds:[n(1.91,"-2.5"),n(1.83,"+2.5")],movement:{1:"down",2:"up"}})],...E(s.leadMs,"BREAK · TABILO")]})},L=T.b1,U=e=>({hcp:e.o.hcp,tot:e.o.tot,win:e.o.win}),q={sport:"basketball",home:L.home,away:L.away,status:L.st,live:!0,score:[58,66],stream:!0,stacked:U(L)},f={name:"Basketball (no chip per basket, timeout follow-up)",render:()=>r.jsx(C,{sport:"basketball",initial:{rows:[q]},steps:[[s.leadMs,a(0,{score:[60,66],stacked:{hcp:w,tot:w,win:[2.38,1.57]},movement:{1:"down",2:"up"}})],[s.leadMs+s.lockMs,a(0,{stacked:{hcp:[n(1.83,"+3.5"),n(2,"-3.5")],tot:[n(1.83,"O 206.5"),n(2,"U 206.5")],win:[2.38,1.57]},lineMovement:{Handicap:{1:"down"},Total:{1:"up"}}})],[s.leadMs+s.moveMs,a(0,{movement:{}})],[s.leadMs+s.lockMs+s.moveMs,a(0,{lineMovement:{}})],[s.leadMs+2600,a(0,{chip:{text:"TIMEOUT · ATL",strong:!0}})],[s.leadMs+2600+s.chipMs,a(0,{chip:{text:"TIMEOUT · ATL"}})],[s.leadMs+2600+s.chipMs+s.calmMs,a(0,{chip:void 0})]]})},m=T.e1,H={sport:"esports",home:m.home,away:m.away,status:m.st,live:!0,score:[1,0],rounds:m.rounds,stream:!0,odds:m.o.win,marketLabel:"Winner"},v={name:"eSports (MAP chip)",render:()=>r.jsx(C,{sport:"esports",initial:{rows:[H,{...H,odds:m.o.mh,marketLabel:"Map handicap"}]},steps:[[s.leadMs,e=>({rows:[{...e.rows[0],score:[1,1],status:"LIVE · 3rd Map",rounds:"0-0",scoreHighlight:1,chip:{text:"MAP 2 · MOUZ",strong:!0},odds:[1.57,2.38],movement:{1:"up",2:"down"}},{...e.rows[1],score:[1,1],status:"LIVE · 3rd Map",rounds:"0-0",scoreHighlight:1,chip:{text:"MAP 2 · MOUZ",strong:!0},odds:w}]})],[s.leadMs+s.lockMs,a(1,{odds:[n(1.91,"-1.5"),n(1.83,"+1.5")],movement:{1:"up",2:"down"}})],...E(s.leadMs,"MAP 2 · MOUZ")]})};function G(){const[e,o]=u.useState("1x2"),[i,c]=u.useState(""),l=u.useRef([]),k=()=>{l.current.forEach(clearTimeout);const t=e==="1x2"?"ou":"1x2";if(matchMedia("(prefers-reduced-motion: reduce)").matches){o(t);return}c("mk-out"),l.current=[window.setTimeout(()=>{o(t),c("mk-in"),requestAnimationFrame(()=>requestAnimationFrame(()=>c("mk-in mk-in-go"))),l.current.push(window.setTimeout(()=>c(""),75))},75)]},p=["ars","bha","avl"].map(t=>I[t]),g={ars:"settled",bha:[1.8,2.05],avl:[1.8,2]};return r.jsxs("div",{style:{width:"var(--phone-w)",background:"var(--fills-fill-bg-secondary)"},children:[r.jsxs("div",{className:"listbar",style:{position:"static"},children:[r.jsx(P,{kind:"stream"}),r.jsx("button",{className:"sbtn",style:{marginLeft:"auto"},"aria-pressed":e==="ou",onClick:k,children:e==="ou"?"Total Goals 2.5":"Full Time"})]}),r.jsx("div",{className:"mkx "+i,children:r.jsx(j,{competition:"pl",market:e,children:p.map(t=>r.jsx(B,{home:t.home,away:t.away,status:t.st,live:!!t.live,score:t.score,market:e,odds:e==="1x2"?t.o["1x2"]:g[t.id]},t.id))})})]})}const x={name:"Market switch, 150 ms crossfade",render:()=>r.jsx(G,{}),play:async({canvasElement:e})=>{if(e.querySelector(".listbar .sbtn").click(),await new Promise(o=>setTimeout(o,400)),e.querySelectorAll(".odds.two").length<1)throw new Error("market did not switch")}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <Sequence sport="football" initial={{
    rows: [fb0, {
      ...fb0,
      market: 'ou',
      odds: [1.80, 2.00]
    }]
  }} steps={[[SC.leadMs, f => ({
    rows: [{
      ...f.rows[0],
      score: [2, 1],
      status: "LIVE · 63'",
      scoreHighlight: 0,
      scoreRoll: {
        i: 0,
        from: 1
      },
      chip: {
        text: 'GOAL · ARS',
        strong: true
      },
      odds: [1.45, 4.20, 7.50],
      movement: {
        0: 'down',
        1: 'up',
        2: 'up'
      }
    }, {
      ...f.rows[1],
      score: [2, 1],
      status: "LIVE · 63'",
      scoreHighlight: 0,
      chip: {
        text: 'GOAL · ARS',
        strong: true
      },
      odds: LOCK2
    }]
  })], [SC.leadMs + 460, all({
    scoreRoll: null
  })], [SC.leadMs + SC.lockMs, upd(1, {
    odds: [1.53, 2.50],
    movement: {
      1: 'down',
      2: 'up'
    }
  })], ...tail(SC.leadMs, 'GOAL · ARS')]} />
}`,...S.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <Sequence sport="tennis" initial={{
    rows: [tn0, {
      ...tn0,
      odds: [L_(1.80, '-3.5'), L_(2.00, '+3.5')],
      marketLabel: 'Game Handicap'
    }]
  }} steps={[[SC.leadMs, f => {
    const ts: TennisScore = {
      ...ts0,
      g: [3, 3],
      p: ['0', '0'],
      srv: 1
    };
    return {
      rows: [{
        ...f.rows[0],
        tennis: ts,
        scoreHighlight: 1,
        chip: {
          text: 'BREAK · TABILO',
          strong: true
        },
        odds: [1.53, 2.50],
        movement: {
          1: 'up',
          2: 'down'
        }
      }, {
        ...f.rows[1],
        tennis: ts,
        scoreHighlight: 1,
        chip: {
          text: 'BREAK · TABILO',
          strong: true
        },
        odds: LOCK2
      }]
    };
  }], [SC.leadMs + SC.lockMs, upd(1, {
    odds: [L_(1.91, '-2.5'), L_(1.83, '+2.5')],
    movement: {
      1: 'down',
      2: 'up'
    }
  })], ...tail(SC.leadMs, 'BREAK · TABILO')]} />
}`,...b.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Basketball (no chip per basket, timeout follow-up)',
  render: () => <Sequence sport="basketball" initial={{
    rows: [bb0]
  }} steps={[[SC.leadMs, upd(0, {
    score: [60, 66],
    stacked: {
      hcp: LOCK2,
      tot: LOCK2,
      win: [2.38, 1.57]
    },
    movement: {
      1: 'down',
      2: 'up'
    }
  })], [SC.leadMs + SC.lockMs, upd(0, {
    stacked: {
      hcp: [L_(1.83, '+3.5'), L_(2.00, '-3.5')],
      tot: [L_(1.83, 'O 206.5'), L_(2.00, 'U 206.5')],
      win: [2.38, 1.57]
    },
    lineMovement: {
      Handicap: {
        1: 'down'
      },
      Total: {
        1: 'up'
      }
    }
  })], [SC.leadMs + SC.moveMs, upd(0, {
    movement: {}
  })], [SC.leadMs + SC.lockMs + SC.moveMs, upd(0, {
    lineMovement: {}
  })], [SC.leadMs + 2600, upd(0, {
    chip: {
      text: 'TIMEOUT · ATL',
      strong: true
    }
  })], [SC.leadMs + 2600 + SC.chipMs, upd(0, {
    chip: {
      text: 'TIMEOUT · ATL'
    }
  })], [SC.leadMs + 2600 + SC.chipMs + SC.calmMs, upd(0, {
    chip: undefined
  })]]} />
}`,...f.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'eSports (MAP chip)',
  render: () => <Sequence sport="esports" initial={{
    rows: [es0, {
      ...es0,
      odds: e1.o.mh as Lined[],
      marketLabel: 'Map handicap'
    }]
  }} steps={[[SC.leadMs, f => ({
    rows: [{
      ...f.rows[0],
      score: [1, 1],
      status: 'LIVE · 3rd Map',
      rounds: '0-0',
      scoreHighlight: 1,
      chip: {
        text: 'MAP 2 · MOUZ',
        strong: true
      },
      odds: [1.57, 2.38],
      movement: {
        1: 'up',
        2: 'down'
      }
    }, {
      ...f.rows[1],
      score: [1, 1],
      status: 'LIVE · 3rd Map',
      rounds: '0-0',
      scoreHighlight: 1,
      chip: {
        text: 'MAP 2 · MOUZ',
        strong: true
      },
      odds: LOCK2
    }]
  })], [SC.leadMs + SC.lockMs, upd(1, {
    odds: [L_(1.91, '-1.5'), L_(1.83, '+1.5')],
    movement: {
      1: 'up',
      2: 'down'
    }
  })], ...tail(SC.leadMs, 'MAP 2 · MOUZ')]} />
}`,...v.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Market switch, 150 ms crossfade',
  render: () => <MarketSwitch />,
  play: async ({
    canvasElement
  }) => {
    (canvasElement.querySelector('.listbar .sbtn') as HTMLElement).click();
    await new Promise(r => setTimeout(r, 400));
    if (canvasElement.querySelectorAll('.odds.two').length < 1) throw new Error('market did not switch');
  }
}`,...x.parameters?.docs?.source}}};const D=["Football","Tennis","Basketball","Esports","MarketSwitchCrossfade"];export{f as Basketball,v as Esports,S as Football,x as MarketSwitchCrossfade,b as Tennis,D as __namedExportsOrder,z as default};
