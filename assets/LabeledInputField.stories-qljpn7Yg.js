import{a as e,n as t}from"./chunk-DnJy8xQt.js";import{t as n}from"./react-DcPxkuoG.js";import{t as r}from"./jsx-runtime-D61dOsBL.js";import{n as i,t as a}from"./LabeledInputField-DSnzBozQ.js";function o(e){let[t,n]=(0,s.useState)(e.value);return(0,c.jsx)(a,{...e,value:t,onChange:n})}var s,c,l,u,d,f,p,m,h,g;t((()=>{s=e(n(),1),i(),c=r(),l={title:`Primitives/LabeledInputField`,component:o,tags:[`autodocs`]},u={args:{testId:`demo`,label:`Unit price`,value:`29.99`,type:`number`}},d={args:{testId:`demo`,label:`Unit price`,value:`-5`,type:`number`,invalid:!0,error:`Enter a value of zero or greater`}},f={args:{testId:`demo`,label:`Unit price`,value:`29.99`,type:`number`,disabled:!0}},p={args:{testId:`demo`,label:`Email`,value:`merchant@example.com`,type:`email`}},m={args:{testId:`demo`,label:`Phone`,value:`+1 555 0100`,type:`tel`}},h={args:{testId:`demo`,label:`Unit price`,value:`0.00`,type:`number`,prefixSlot:`$`}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    testId: 'demo',
    label: 'Unit price',
    value: '29.99',
    type: 'number'
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    testId: 'demo',
    label: 'Unit price',
    value: '-5',
    type: 'number',
    invalid: true,
    error: 'Enter a value of zero or greater'
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    testId: 'demo',
    label: 'Unit price',
    value: '29.99',
    type: 'number',
    disabled: true
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    testId: 'demo',
    label: 'Email',
    value: 'merchant@example.com',
    type: 'email'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    testId: 'demo',
    label: 'Phone',
    value: '+1 555 0100',
    type: 'tel'
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    testId: 'demo',
    label: 'Unit price',
    value: '0.00',
    type: 'number',
    prefixSlot: '$'
  }
}`,...h.parameters?.docs?.source}}},g=[`Default`,`WithError`,`Disabled`,`EmailType`,`TelType`,`WithPrefixSlot`]}))();export{u as Default,f as Disabled,p as EmailType,m as TelType,d as WithError,h as WithPrefixSlot,g as __namedExportsOrder,l as default};