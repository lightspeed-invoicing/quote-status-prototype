import{a as e,n as t}from"./chunk-DnJy8xQt.js";import{t as n}from"./react-DcPxkuoG.js";import{t as r}from"./jsx-runtime-D61dOsBL.js";import{Q as i,X as a,_ as o,g as s}from"./ActivityFeed-w5atPtWm.js";function c({initial:e,quoteTotal:t=1e3}){let[n,r]=(0,l.useState)(!0),[i,o]=(0,l.useState)(e);return(0,u.jsxs)(`div`,{style:{padding:`20px`,minHeight:`100vh`},children:[(0,u.jsxs)(`button`,{onClick:()=>r(!n),style:{padding:`8px 16px`,marginBottom:`20px`,cursor:`pointer`,backgroundColor:`#3217e3`,color:`white`,border:`none`,borderRadius:`4px`},children:[n?`Close`:`Open`,` Discount Dialog`]}),i&&(0,u.jsxs)(`div`,{style:{marginBottom:`20px`,padding:`10px`,backgroundColor:`#f0f0f0`},children:[(0,u.jsxs)(`p`,{children:[`Current discount: `,i.type,` -`,` `,i.type===`percentage`?`${i.percentage}%`:`$${i.fixedAmount}`]}),(0,u.jsxs)(`p`,{children:[`Amount: $`,i.calculatedAmount?.toFixed(2)||`0.00`]})]}),(0,u.jsx)(s,{isOpen:n,discount:i,quoteTotal:t,onApply:(e,n,i)=>{o({type:e,percentage:n,fixedAmount:i,calculatedAmount:a(t,n,i)}),r(!1)},onClear:()=>{o(void 0),r(!1)},onClose:()=>r(!1),mutationError:null})]})}var l,u,d,f,p,m,h;t((()=>{l=e(n(),1),i(),o(),u=r(),d={title:`Composites/DiscountDialog`,component:s,tags:[`autodocs`],parameters:{viewport:{defaultViewport:`iphone12`},layout:`fullscreen`}},f={render:()=>(0,u.jsx)(c,{initial:void 0})},p={render:()=>(0,u.jsx)(c,{initial:{type:`percentage`,percentage:10,calculatedAmount:100}})},m={render:()=>(0,u.jsx)(c,{initial:{type:`fixed`,fixedAmount:50,calculatedAmount:50}})},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <Interactive initial={undefined} />
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Interactive initial={{
    type: 'percentage',
    percentage: 10,
    calculatedAmount: 100
  }} />
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <Interactive initial={{
    type: 'fixed',
    fixedAmount: 50,
    calculatedAmount: 50
  }} />
}`,...m.parameters?.docs?.source}}},h=[`Empty`,`PrePopulatedPercentage`,`PrePopulatedFixed`]}))();export{f as Empty,m as PrePopulatedFixed,p as PrePopulatedPercentage,h as __namedExportsOrder,d as default};