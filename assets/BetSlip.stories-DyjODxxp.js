import{u as H,r as o,j as e,h as D}from"./iframe-_90ztAqB.js";import{R as b,O as v,a as V}from"./icons-CeKReO-r.js";import{a as $}from"./Panels-DG-jc9AE.js";import"./preload-helper-PPVm8Dsz.js";const l=[{out:"Arsenal",market:"Full Time",match:"Arsenal v Chelsea",price:1.45},{out:"Brighton & Hove Albion",market:"Full Time",match:"Brighton & Hove Albion v Nottingham Forest",price:1.95},{out:"Over",market:"Total Goals 2.5",match:"Real Madrid v Barcelona",price:1.9}];function I({selections:n=l.slice(0,1),confirmation:N=!1,confirmMs:a=5e3,onOpen:p}){const{t:m,price:u,total:q}=H(),[t,c]=o.useState(n),[i,d]=o.useState(N),L=JSON.stringify(n);o.useEffect(()=>{c(n),d(N)},[L,N]),o.useEffect(()=>{if(!i)return;const r=setTimeout(()=>d(!1),a);return()=>clearTimeout(r)},[i,a]);const h=t.length;if(!h)return null;const f=m(`${h} ${h>1?"selections":"selection"}`);if(i){const r=t[h-1];return e.jsxs("div",{className:"slip",children:[e.jsxs("button",{className:"slip-open conf",onClick:p,children:[e.jsx("b",{children:r.out}),e.jsxs("span",{className:"what",children:[" · ",r.match]}),e.jsx("span",{className:"price",children:u(r.price)}),e.jsxs("span",{className:"sr",children:[", ",m(`Open bet slip, ${f}`)]})]}),e.jsx("button",{className:"undo","aria-label":m(`Undo, remove ${r.out} from bet slip`),onClick:()=>{c(x=>x.slice(0,-1)),d(!1)},children:m("Undo")})]})}const O=q(t.reduce((r,x)=>r*x.price,1));return e.jsx("div",{className:"slip",children:e.jsxs("button",{className:"slip-open","aria-expanded":"false",onClick:p,children:[e.jsx("span",{className:"n","aria-hidden":"true",children:h}),e.jsx("span",{className:"st-t",children:m("Betslip")}),e.jsxs("span",{className:"od",children:[e.jsx("span",{children:m(h>1?"Total odds":"Odds")})," ",e.jsx("b",{children:O})]}),e.jsx("span",{className:"chev-up","aria-hidden":"true",children:e.jsx(b,{html:v.slipArrow})}),e.jsxs("span",{className:"sr",children:[", ",f]})]})})}function g({selections:n=l.slice(0,2),stake:N=10}){const{t:a,price:p,total:m,money:u,country:q}=H(),t=o.useId(),[c,i]=o.useState(n),[d,L]=o.useState(N),[h,f]=o.useState(!1),O=JSON.stringify(n);o.useEffect(()=>{i(n),f(!1)},[O]);const r=c.length,x=c.filter(s=>!s.suspended).reduce((s,j)=>s*j.price,1),_=c.filter(s=>s.was!=null&&s.was!==s.price).length,J=_>0,Y={UK:"pounds",SE:"kronor",DK:"kronor"}[q]||"euros",[S,G]=o.useState(null);return h&&S?e.jsxs($,{label:t,className:"slipsheet",scrimClass:"slipscrim",children:[e.jsxs("div",{className:"shead",children:[e.jsx("div",{className:"grab"}),e.jsx("h3",{id:t,children:a("Betslip")})]}),e.jsxs("div",{className:"recap",role:"status",children:[e.jsxs("p",{className:"placed",children:[e.jsx("b",{children:a("Bet placed")})," · ",a(D(S.rows.length))]}),e.jsx("ul",{className:"rclist",children:S.rows.map(s=>e.jsxs("li",{children:[e.jsxs("span",{children:[s.out,e.jsxs("span",{className:"cap",children:[" · ",s.match]})]}),e.jsx("b",{children:p(s.price)})]},s.out))}),e.jsxs("dl",{className:"rcsum",children:[e.jsxs("div",{children:[e.jsx("dt",{children:a("Stake")}),e.jsx("dd",{children:u(S.stake)})]}),e.jsxs("div",{children:[e.jsx("dt",{children:a("Potential payout")}),e.jsx("dd",{children:u(S.stake*S.tot)})]})]})]}),e.jsxs("button",{className:"item",onClick:()=>{f(!1),i(n)},children:[e.jsx(b,{html:V.arrow}),a("Close")]})]}):r?e.jsxs($,{label:t,className:"slipsheet",scrimClass:"slipscrim",children:[e.jsx("div",{className:"shead",children:e.jsxs("div",{className:"slip-h",children:[e.jsx("span",{className:"n","aria-hidden":"true",children:r}),e.jsx("h3",{id:t,children:a("Betslip")}),e.jsx("button",{className:"ib","aria-label":a("Collapse bet slip"),children:e.jsx("span",{className:"chev-dn",children:e.jsx(b,{html:v.slipArrow})})}),e.jsx("span",{className:"sp1"}),e.jsx("button",{className:"ib","aria-label":a("Bet slip settings"),children:e.jsx(b,{html:v.gear})}),e.jsx("button",{className:"ib bin","aria-label":a("Remove all selections"),onClick:()=>i([]),children:e.jsx(b,{html:v.bin})})]})}),e.jsx("div",{className:"srows",children:c.map((s,j)=>{const R=s.was!=null&&s.was!==s.price,F=R&&s.price>s.was;return e.jsxs("div",{className:"srow",children:[e.jsxs("div",{className:"sx",children:[e.jsx("b",{children:s.out}),e.jsxs("span",{className:"cap",children:[a(s.market)," · ",s.match]})]}),e.jsx("div",{className:"sp",children:s.suspended?e.jsx("span",{className:"ssusp",children:a("Suspended")}):R?e.jsxs(e.Fragment,{children:[e.jsx("s",{children:p(s.was)}),e.jsx("span",{className:"nw "+(F?"up":"down"),"aria-label":a(`new price ${p(s.price)}, ${F?"up":"down"}`),children:p(s.price)})]}):p(s.price)}),e.jsx("button",{className:"sdel","aria-label":a(`Remove ${s.out}`),onClick:()=>i(z=>z.filter((W,Q)=>Q!==j)),children:e.jsx(b,{html:v.del})})]},s.out+j)})}),r>1&&e.jsxs("p",{className:"acca",children:[a(D(r))," · ",a("Total odds")," ",m(x)]}),e.jsxs("div",{className:"sfoot",children:[e.jsxs("label",{className:"stake",children:[e.jsx("span",{children:a("Stake")}),e.jsx("input",{inputMode:"decimal",defaultValue:u(d),"aria-label":a(`Stake in ${Y}`),onChange:s=>L(parseFloat(s.target.value.replace(",",".").replace(/[^0-9.]/g,""))||0)})]}),e.jsxs("div",{className:"payout",children:[e.jsx("span",{children:a("Payout")}),e.jsx("b",{children:u(d*x)}),c.some(s=>s.suspended)&&e.jsx("span",{className:"pex",children:a("Excluding suspended selections")})]})]}),c.some(s=>s.suspended)?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"place",disabled:!0,"aria-disabled":"true","aria-describedby":t+"-ps",children:a(`Place bet ${u(d)}`)}),e.jsx("p",{className:"pnote",id:t+"-ps",children:a("A selection is suspended. You can bet when it reopens.")})]}):J?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"place",onClick:()=>i(s=>s.map(j=>({...j,was:j.price}))),children:a("Accept new odds")}),e.jsx("p",{className:"pnote",children:a(`${_===1?"1 price has changed":`${_} prices have changed`} since you added ${r>1?"these selections":"this selection"}.`)})]}):e.jsx("button",{className:"place",onClick:()=>{G({rows:c,stake:d,tot:x}),f(!0)},children:a(`Place bet ${u(d)}`)})]}):e.jsxs($,{label:t,className:"slipsheet",scrimClass:"slipscrim",children:[e.jsxs("div",{className:"shead",children:[e.jsx("div",{className:"grab"}),e.jsx("h3",{id:t,children:a("Betslip")})]}),e.jsx("p",{className:"placed",role:"status",children:a("Bet slip empty")}),e.jsxs("button",{className:"item",onClick:()=>i(n),children:[e.jsx(b,{html:V.arrow}),a("Close")]})]})}I.__docgenInfo={description:"Collapsed bet slip bar, 48 px + 1 px top border, above the bottom nav. Hidden when empty.",methods:[],displayName:"BetSlipBar",props:{selections:{required:!1,tsType:{name:"Array",elements:[{name:"Selection"}],raw:"Selection[]"},description:"",defaultValue:{value:"SAMPLE.slice(0, 1)",computed:!0}},confirmation:{required:!1,tsType:{name:"boolean"},description:"Confirmation: the added selection with Undo for 5 s, then the collapsed bar.",defaultValue:{value:"false",computed:!1}},confirmMs:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"5000",computed:!1}},onOpen:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}}};g.__docgenInfo={description:"Expanded bet slip sheet: selections on the page fill, stake 112 x 54, payout, Place bet; Accept new odds when a price changed.",methods:[],displayName:"BetSlipExpanded",props:{selections:{required:!1,tsType:{name:"Array",elements:[{name:"Selection"}],raw:"Selection[]"},description:"",defaultValue:{value:"SAMPLE.slice(0, 2)",computed:!0}},stake:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"10",computed:!1}}}};const{expect:U,userEvent:K}=__STORYBOOK_MODULE_TEST__,ae={title:"Components/BetSlip",component:I,parameters:{frame:"device"},argTypes:{selections:{description:"Selections in the slip; empty = no bar"},confirmation:{description:"Added selection + Undo for 5 s, then the collapsed bar"},confirmMs:{control:{type:"number",step:500},description:"Confirmation duration"}},args:{selections:l.slice(0,1),confirmation:!1,confirmMs:5e3}},E={name:"Bar, confirmation with Undo",args:{confirmation:!0,confirmMs:6e5},play:async({canvasElement:n})=>{await U(n.querySelector(".undo")).toBeVisible()}},w={name:"Bar, Undo removes",args:{selections:l.slice(0,2),confirmation:!0,confirmMs:6e5},play:async({canvasElement:n})=>{await K.click(n.querySelector(".undo")),await U(n.querySelector(".slip .n")).toHaveTextContent("1")}},y={name:"Bar, collapsed Single"},k={name:"Bar, collapsed Double (Total odds)",args:{selections:l.slice(0,2)}},B={name:"Bar, collapsed Treble (Total odds)",args:{selections:l.slice(0,3)}},T={name:"Expanded, default",render:n=>e.jsx(g,{...n}),args:{selections:l.slice(0,2),stake:10}},C={name:"Expanded, accept new odds",render:n=>e.jsx(g,{...n}),args:{selections:[{...l[0],was:1.5},{...l[1],was:1.9,price:2}],stake:10}},A={name:"Expanded, selection suspended (Place bet disabled)",render:n=>e.jsx(g,{...n}),args:{selections:[l[0],{...l[2],suspended:!0}],stake:10}},M={name:"Expanded, Treble",render:n=>e.jsx(g,{...n}),args:{selections:l.slice(0,3),stake:10}},P={name:"Bet placed recap",render:n=>e.jsx(g,{...n}),args:{selections:l.slice(0,2),stake:10},play:async({canvasElement:n})=>{await K.click(n.querySelector(".place")),await U(n.querySelector(".recap")).toBeInTheDocument()}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Bar, confirmation with Undo',
  args: {
    confirmation: true,
    confirmMs: 600000
  },
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelector('.undo')).toBeVisible();
  }
}`,...E.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Bar, Undo removes',
  args: {
    selections: SAMPLE.slice(0, 2),
    confirmation: true,
    confirmMs: 600000
  },
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(canvasElement.querySelector('.undo') as HTMLElement);
    await expect(canvasElement.querySelector('.slip .n')).toHaveTextContent('1');
  }
}`,...w.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Bar, collapsed Single'
}`,...y.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Bar, collapsed Double (Total odds)',
  args: {
    selections: SAMPLE.slice(0, 2)
  }
}`,...k.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Bar, collapsed Treble (Total odds)',
  args: {
    selections: SAMPLE.slice(0, 3)
  }
}`,...B.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Expanded, default',
  render: a => <BetSlipExpanded {...a} />,
  args: {
    selections: SAMPLE.slice(0, 2),
    stake: 10
  }
}`,...T.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Expanded, accept new odds',
  render: a => <BetSlipExpanded {...a} />,
  args: {
    selections: [{
      ...SAMPLE[0],
      was: 1.50
    }, {
      ...SAMPLE[1],
      was: 1.90,
      price: 2.00
    }],
    stake: 10
  }
}`,...C.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Expanded, selection suspended (Place bet disabled)',
  render: a => <BetSlipExpanded {...a} />,
  args: {
    selections: [SAMPLE[0], {
      ...SAMPLE[2],
      suspended: true
    }],
    stake: 10
  }
}`,...A.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Expanded, Treble',
  render: a => <BetSlipExpanded {...a} />,
  args: {
    selections: SAMPLE.slice(0, 3),
    stake: 10
  }
}`,...M.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Bet placed recap',
  render: a => <BetSlipExpanded {...a} />,
  args: {
    selections: SAMPLE.slice(0, 2),
    stake: 10
  },
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(canvasElement.querySelector('.place') as HTMLElement);
    await expect(canvasElement.querySelector('.recap')).toBeInTheDocument();
  }
}`,...P.parameters?.docs?.source}}};const ne=["Confirmation","UndoRemoves","CollapsedSingle","CollapsedDouble","CollapsedTreble","Expanded","AcceptNewOdds","SelectionSuspended","ExpandedTreble","BetPlaced"];export{C as AcceptNewOdds,P as BetPlaced,k as CollapsedDouble,y as CollapsedSingle,B as CollapsedTreble,E as Confirmation,T as Expanded,M as ExpandedTreble,A as SelectionSuspended,w as UndoRemoves,ne as __namedExportsOrder,ae as default};
