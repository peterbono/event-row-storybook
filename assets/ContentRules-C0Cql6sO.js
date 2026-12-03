import{j as e}from"./iframe-DGZIWn6W.js";import{u as a,M as s}from"./blocks-vbNLoMLO.js";import{L as r}from"./tables-wTQqwWEz.js";import"./preload-helper-PPVm8Dsz.js";import"./index-C8fgEVEA.js";function o(n){const t={code:"code",h1:"h1",h2:"h2",p:"p",...a(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{title:"Content rules"}),`
`,e.jsx(t.h1,{id:"content-rules",children:"Content rules"}),`
`,e.jsxs(t.p,{children:[`| Rule | Limit |
|---|---|
| Cause chip | 16 characters max; the chip truncates last |
| Suspension reason | 24 characters max, one line, ellipsis |
| Strong phase (3 s) | status + chip only; stream if it fits; then the calm phase (60 s in the product) and the hidden indicators fade back in 150 ms |
| Calm chip or none | show every indicator while 8 px stay free before the ••• target; else hide Golden Sub, then Early Payout, boost count, boost, favourite, stream |
| Row status glyphs | Favourite, stream, boost, Early Payout, Golden Sub, in that order, last one next to the status: 12 px in a 16 px box, always filled, Icons/icon-secondary (never gold, green or red). Landscape glyphs (Early Payout, Golden Sub) use their own 16 px grid, ink up to 14 px wide. Passive: the row opens the match page, the ••• sheet repeats the same glyph on its tab |
| Golden Sub | official BetMGM pictogram only, one drawing for the row, the sheet tab and Figma; accessible name “Golden Sub available”, added last to the row name |
| Protection zone | 8 px free before the ••• target (Spacing/spacing-status-protection) |
| Live status | `,e.jsx(t.code,{children:"LIVE · 63'"}),", ",e.jsx(t.code,{children:"LIVE · 2nd Set"}),", ",e.jsx(t.code,{children:"LIVE · 3rd Q 6:13"}),", ",e.jsx(t.code,{children:"LIVE · 1st Map"}),"; HT stays ",e.jsx(t.code,{children:"HT"}),` |
| Tennis names | surname only on the row (`,e.jsx(t.code,{children:"Navone"}),"); initials + surname when the surname is shared on the tour (",e.jsx(t.code,{children:"J.M. Cerundolo"}),`); full name in the accessible label |
| Italy | no boosts, Early Payout or Golden Sub; no Popular section |
| Popular | never a count, percentage, badge, flame, rank, "trending" or "hot"; never red or green; no motion, the order only changes on refresh; pre-match only, a match leaves at kick-off |
| Popular, (i) sheet | "How Popular works" / "Upcoming matches with the most bets placed on BetMGM in the last 24 hours. Based on what players bet, not picked by us. Updated through the day." / "A match leaves Popular when it kicks off. You will find it in Live." / "Popularity does not indicate a likely outcome." / OK |
| Popular, level 2 empty | "No popular matches right now" / "Check back later today." / Browse football |`]}),`
`,e.jsx(t.p,{children:"Hidden indicators stay in the row's accessible name (not in Italy, where they are not offered)."}),`
`,e.jsx(t.h2,{id:"lengths-in-the-6-markets",children:"Lengths in the 6 markets"}),`
`,e.jsx(r,{})]})}function u(n={}){const{wrapper:t}={...a(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(o,{...n})}):o(n)}export{u as default};
