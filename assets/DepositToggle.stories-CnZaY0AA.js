import{a as e,n as t}from"./chunk-DnJy8xQt.js";import{t as n}from"./react-DcPxkuoG.js";import{t as r}from"./jsx-runtime-D61dOsBL.js";import{F as i,I as a}from"./ActivityFeed-Ds9ARLdj.js";function o({initial:e,quoteTotal:t=300,disabled:n}){let[r,a]=(0,s.useState)(e);return(0,c.jsx)(i,{deposit:r,quoteTotal:t,onApply:e=>a(e),onClear:()=>a(null),disabled:n})}var s,c,l,u,d,f,p,m;t((()=>{s=e(n(),1),a(),c=r(),l={title:`Composites/DepositToggle`,component:i,tags:[`autodocs`],decorators:[e=>(0,c.jsx)(`div`,{style:{maxWidth:480},children:(0,c.jsx)(`div`,{className:`quote-builder-card flex flex-col gap-4`,children:(0,c.jsx)(e,{})})})]},u={render:()=>(0,c.jsx)(o,{initial:null})},d={render:()=>(0,c.jsx)(o,{initial:{type:`percentage`,amount:25}})},f={render:()=>(0,c.jsx)(o,{initial:{type:`fixed`,amount:50}})},p={render:()=>(0,c.jsx)(o,{initial:null,disabled:!0})},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <Interactive initial={null} />
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <Interactive initial={{
    type: 'percentage',
    amount: 25
  }} />
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <Interactive initial={{
    type: 'fixed',
    amount: 50
  }} />
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Interactive initial={null} disabled />
}`,...p.parameters?.docs?.source},description:{story:`Lightspeed Payments not enabled: read-only field + info tooltip.`,...p.parameters?.docs?.description}}},m=[`NoDeposit`,`PercentageDeposit`,`FixedDeposit`,`Disabled`]}))();export{p as Disabled,f as FixedDeposit,u as NoDeposit,d as PercentageDeposit,m as __namedExportsOrder,l as default};