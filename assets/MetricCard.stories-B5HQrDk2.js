import{n as e}from"./chunk-DnJy8xQt.js";import{t}from"./jsx-runtime-D61dOsBL.js";import{N as n,t as r}from"./index.es-BAAAKIlE.js";import{i,r as a}from"./ActivityFeed-DYtWe7Ht.js";function o({label:e,value:t,count:r,subtitle:a}){let{formatCurrency:o}=i(),c=o(t,`USD`,0),l=[r===1?`1 quote`:`${r} quotes`,a].filter(Boolean).join(` · `);return(0,s.jsxs)(n,{children:[(0,s.jsx)(`p`,{className:`typography-body-sm text-neutral-soft`,children:e}),(0,s.jsx)(`p`,{className:`typography-heading-xl`,children:c}),(0,s.jsx)(`p`,{className:`typography-body-xs text-neutral-soft`,children:l})]})}var s,c=e((()=>{r(),a(),s=t(),o.__docgenInfo={description:``,methods:[],displayName:`MetricCard`,props:{label:{required:!0,tsType:{name:`string`},description:``},value:{required:!0,tsType:{name:`number`},description:`Aggregate quote value in USD; formatted internally.`},count:{required:!0,tsType:{name:`number`},description:"Number of quotes contributing to `value`; pluralized."},subtitle:{required:!1,tsType:{name:`string`},description:"Optional subtitle joined to the count line with ` · `."}}}})),l,u,d,f,p,m;e((()=>{c(),l={title:`Primitives/MetricCard`,component:o,tags:[`autodocs`],argTypes:{label:{control:`text`},value:{control:`number`},count:{control:`number`},subtitle:{control:`text`}}},u={args:{label:`Proposed`,value:0,count:0}},d={args:{label:`Change requested`,value:96065,count:1}},f={args:{label:`Proposed`,value:98325,count:5}},p={args:{label:`Won`,value:75432,count:3,subtitle:`Last 30 days`}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Proposed',
    value: 0,
    count: 0
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Change requested',
    value: 96065,
    count: 1
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Proposed',
    value: 98325,
    count: 5
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Won',
    value: 75432,
    count: 3,
    subtitle: 'Last 30 days'
  }
}`,...p.parameters?.docs?.source}}},m=[`ZeroQuotes`,`SingleQuote`,`MultipleQuotes`,`WithSubtitle`]}))();export{f as MultipleQuotes,d as SingleQuote,p as WithSubtitle,u as ZeroQuotes,m as __namedExportsOrder,l as default};