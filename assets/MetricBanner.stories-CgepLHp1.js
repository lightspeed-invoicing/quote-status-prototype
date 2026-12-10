import{a as e,n as t}from"./chunk-DnJy8xQt.js";import{t as n}from"./react-DcPxkuoG.js";import{t as r}from"./jsx-runtime-D61dOsBL.js";import{i,r as a}from"./ActivityFeed-7AnIu-eR.js";function o(e,t){return[e===1?`1 quote`:`${e} quotes`,t].filter(Boolean).join(` · `)}function s({metrics:e}){let{formatCurrency:t}=i();return(0,l.jsx)(`div`,{className:`flex items-center gap-8`,children:e.map((e,n)=>(0,l.jsxs)(c.Fragment,{children:[n>0?(0,l.jsx)(`div`,{className:`h-10 shrink-0 bg-neutral-soft`,style:{width:1},"aria-hidden":`true`}):null,(0,l.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,l.jsx)(`p`,{className:`typography-body-sm`,children:e.label}),(0,l.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,l.jsx)(`p`,{className:`typography-body-md font-medium`,children:t(e.value,`USD`)}),(0,l.jsx)(`p`,{className:`typography-body-xs text-neutral-soft`,children:o(e.count,e.subtitle)})]})]})]},n))})}var c,l,u=t((()=>{c=e(n(),1),a(),l=r(),s.__docgenInfo={description:``,methods:[],displayName:`MetricBanner`,props:{metrics:{required:!0,tsType:{name:`Array`,elements:[{name:`MetricItem`}],raw:`MetricItem[]`},description:``}}}})),d,f,p,m,h,g,_;t((()=>{u(),d={title:`Primitives/MetricBanner`,component:s,tags:[`autodocs`],argTypes:{metrics:{control:`object`}}},f={args:{metrics:[]}},p={args:{metrics:[{label:`Won`,value:75432,count:3,subtitle:`Last 30 days`}]}},m={args:{metrics:[{label:`Proposed`,value:98325,count:5},{label:`Change requested`,value:96065,count:1},{label:`Won`,value:75432,count:3,subtitle:`Last 30 days`}]}},h={args:{metrics:[{label:`Proposed`,value:0,count:0},{label:`Change requested`,value:0,count:0},{label:`Won`,value:0,count:0,subtitle:`Last 30 days`}]}},g={args:{metrics:[{label:`Proposed`,value:125e4,count:42},{label:`Change requested`,value:340500,count:7},{label:`Won`,value:21e5,count:65,subtitle:`Last 30 days`}]}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    metrics: [] satisfies MetricItem[]
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    metrics: [{
      label: 'Won',
      value: 75432,
      count: 3,
      subtitle: 'Last 30 days'
    }] satisfies MetricItem[]
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    metrics: [{
      label: 'Proposed',
      value: 98325,
      count: 5
    }, {
      label: 'Change requested',
      value: 96065,
      count: 1
    }, {
      label: 'Won',
      value: 75432,
      count: 3,
      subtitle: 'Last 30 days'
    }] satisfies MetricItem[]
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    metrics: [{
      label: 'Proposed',
      value: 0,
      count: 0
    }, {
      label: 'Change requested',
      value: 0,
      count: 0
    }, {
      label: 'Won',
      value: 0,
      count: 0,
      subtitle: 'Last 30 days'
    }] satisfies MetricItem[]
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    metrics: [{
      label: 'Proposed',
      value: 1_250_000,
      count: 42
    }, {
      label: 'Change requested',
      value: 340_500,
      count: 7
    }, {
      label: 'Won',
      value: 2_100_000,
      count: 65,
      subtitle: 'Last 30 days'
    }] satisfies MetricItem[]
  }
}`,...g.parameters?.docs?.source}}},_=[`Empty`,`SingleMetric`,`MultipleMetrics`,`AllZero`,`LargeValues`]}))();export{h as AllZero,f as Empty,g as LargeValues,m as MultipleMetrics,p as SingleMetric,_ as __namedExportsOrder,d as default};