import{j as e}from"./iframe-DGZIWn6W.js";import{u as i,M as r}from"./blocks-vbNLoMLO.js";import"./preload-helper-PPVm8Dsz.js";import"./index-C8fgEVEA.js";function n(o){const t={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...i(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Introduction"}),`
`,e.jsx(t.h1,{id:"event-row",children:"Event row"}),`
`,e.jsx(t.p,{children:"The event row and its parts for the sportsbook list, built from the phone prototype and the BetMGM tokens exported from Figma. Use the toolbar to switch market (language, currency, odds format, promotions) and phone width."}),`
`,e.jsx(t.h2,{id:"popular",children:"Popular"}),`
`,e.jsxs(t.p,{children:["Upcoming matches with the most bets placed, built only from existing parts: ",e.jsx(t.code,{children:"SectionTitle"})," gains two optional props, ",e.jsx(t.code,{children:"chevron"})," (the whole title becomes one 44 px button to the full list) and ",e.jsx(t.code,{children:"info"})," (an (i) that opens the explainer sheet). ",e.jsx(t.code,{children:"PopularSection"})," composes it with ",e.jsx(t.code,{children:"CompetitionBlock"})," and the event row, unchanged."]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:"Home: 3 rows right under the sport strip; fewer than 3 qualifying matches and nothing is drawn."}),`
`,e.jsx(t.li,{children:"Level 2: the full list, strictly by volume, a competition header each time the competition changes."}),`
`,e.jsxs(t.li,{children:[e.jsx(t.code,{children:"showPopular"})," on the Home screen template: a per-market setting, off by default until that market's compliance approves, Italy off. Off = the home as today, Top Events first in Featured."]}),`
`]})]})}function c(o={}){const{wrapper:t}={...i(),...o.components};return t?e.jsx(t,{...o,children:e.jsx(n,{...o})}):n(o)}export{c as default};
