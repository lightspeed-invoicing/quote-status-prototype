import{a as e,n as t}from"./chunk-DnJy8xQt.js";import{t as n}from"./react-DcPxkuoG.js";import{t as r}from"./jsx-runtime-D61dOsBL.js";import{n as i,t as a}from"./ProjectTitleField-RHxRLOB6.js";function o({initial:e,isReadOnly:t,fallback:n}){let[r,i]=(0,s.useState)(e);return(0,c.jsx)(a,{projectTitle:r,onProjectTitleChange:i,isReadOnly:t,fallback:n})}var s,c,l,u,d,f,p,m,h,g;t((()=>{s=e(n(),1),i(),c=r(),l={title:`Primitives/ProjectTitleField`,component:o,tags:[`autodocs`],argTypes:{initial:{control:`text`,description:`Initial title rendered into the local buffer on mount.`},isReadOnly:{control:`boolean`,description:"Switches the field into the read-only `<h2>` render branch."},fallback:{control:`text`,description:"Optional derived-identity fallback (typically a formatted quote number like `QUO-00001`). Read-only: surfaced as `{title} ({fallback})` or alone. Editable: seeds the input as real, editable text (not the placeholder) when the title is empty, and is never persisted unless the merchant edits it."}}},u={args:{initial:``}},d={args:{initial:`Loft renovation — pendant lights`}},f={args:{initial:``,fallback:`QUO-00001`}},p={args:{initial:`Loft renovation — pendant lights`,isReadOnly:!0}},m={args:{initial:`Loft renovation — pendant lights`,isReadOnly:!0,fallback:`QUO-00001`}},h={args:{initial:``,isReadOnly:!0,fallback:`QUO-00001`}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    initial: ''
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    initial: 'Loft renovation — pendant lights'
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    initial: '',
    fallback: 'QUO-00001'
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    initial: 'Loft renovation — pendant lights',
    isReadOnly: true
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    initial: 'Loft renovation — pendant lights',
    isReadOnly: true,
    fallback: 'QUO-00001'
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    initial: '',
    isReadOnly: true,
    fallback: 'QUO-00001'
  }
}`,...h.parameters?.docs?.source}}},g=[`EditableEmpty`,`EditableFilled`,`EditableDefaultFromQuoteNumber`,`ReadOnlyFilled`,`ReadOnlyFilledWithFallback`,`ReadOnlyEmptyWithFallback`]}))();export{f as EditableDefaultFromQuoteNumber,u as EditableEmpty,d as EditableFilled,h as ReadOnlyEmptyWithFallback,p as ReadOnlyFilled,m as ReadOnlyFilledWithFallback,g as __namedExportsOrder,l as default};