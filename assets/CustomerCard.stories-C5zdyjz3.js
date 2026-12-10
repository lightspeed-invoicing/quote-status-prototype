import{a as e,n as t}from"./chunk-DnJy8xQt.js";import{t as n}from"./react-DcPxkuoG.js";import{t as r}from"./jsx-runtime-D61dOsBL.js";import{T as i,w as a}from"./ActivityFeed-CWieFThx.js";function o({initialCustomer:e,isReadOnly:t=!1,withRemove:n=!1,withEdit:r=!1}){let[i,o]=(0,s.useState)(e);return(0,c.jsx)(a,{customer:i,isReadOnly:t,onRemove:n?()=>o(null):void 0,onEdit:r?()=>console.log(`onEdit invoked — host opens edit modal`):void 0})}var s,c,l,u,d,f,p,m,h,g;t((()=>{s=e(n(),1),i(),c=r(),l={title:`Composites/CustomerCard`,component:o,tags:[`autodocs`]},u={id:`c1`,name:`Alice Martin`,email:`alice@example.com`,phone:`6045551234`},d={args:{initialCustomer:null}},f={args:{initialCustomer:u,withEdit:!0}},p={args:{initialCustomer:u,withRemove:!0,withEdit:!0}},m={args:{initialCustomer:{id:`c2`,name:`Tweety Twit`},withEdit:!0,withRemove:!0}},h={args:{initialCustomer:u,isReadOnly:!0}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    initialCustomer: null
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    initialCustomer: sampleCustomer,
    withEdit: true
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    initialCustomer: sampleCustomer,
    withRemove: true,
    withEdit: true
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    initialCustomer: {
      id: 'c2',
      name: 'Tweety Twit'
    },
    withEdit: true,
    withRemove: true
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    initialCustomer: sampleCustomer,
    isReadOnly: true
  }
}`,...h.parameters?.docs?.source}}},g=[`Empty`,`Selected`,`WithRemove`,`PendingEmail`,`Locked`]}))();export{d as Empty,h as Locked,m as PendingEmail,f as Selected,p as WithRemove,g as __namedExportsOrder,l as default};