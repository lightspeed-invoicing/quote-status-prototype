import{a as e,n as t}from"./chunk-DnJy8xQt.js";import{t as n}from"./react-DcPxkuoG.js";import{t as r}from"./jsx-runtime-D61dOsBL.js";import{b as i,x as a}from"./ActivityFeed-DFZdMsMD.js";function o({initialItem:e,isReadOnly:t=!1,withRemove:n=!1,canEditPrice:r=!1,maxDiscountPercent:a=0}){let[o,l]=(0,s.useState)(e);return(0,c.jsx)(i,{item:o,isReadOnly:t,canEditPrice:r,maxDiscountPercent:a,onApply:e=>{l(t=>({...t,quantity:e.quantity,unitPrice:e.isMarkup?e.unitPrice:t.unitPrice,discountPercent:e.discountPercent,note:e.note,lineSubtotal:Math.round(e.unitPrice*e.quantity*100)/100}))},onRemove:n?e=>{console.log(`onRemove invoked for`,e)}:void 0})}var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;t((()=>{s=e(n(),1),a(),c=r(),l={title:`Composites/LineItemCard`,component:o,tags:[`autodocs`]},u={type:`line_item`,id:`li-1`,productName:`Haven Sofa — Slate Grey`,sku:`HS-SG-001`,quantity:2,basePrice:649.5,unitPrice:649.5,discountPercent:0,lineSubtotal:1299},d={...u,id:`li-2`,productName:`Throw Pillow Set`,sku:`TP-001`,quantity:1,unitPrice:89.99,discountPercent:10,lineSubtotal:80.99},f={args:{initialItem:u}},p={args:{initialItem:u}},m={args:{initialItem:u}},h={args:{initialItem:d}},g={args:{initialItem:d,isReadOnly:!0}},_={args:{initialItem:u}},v={args:{initialItem:u}},y={args:{initialItem:{...u,id:`li-3`,note:`Please engrave initials on the left arm.`}}},b={args:{initialItem:u,withRemove:!0}},x={args:{initialItem:u,canEditPrice:!0}},S={args:{initialItem:u,canEditPrice:!0,maxDiscountPercent:20}},C={args:{initialItem:u,canEditPrice:!1}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    initialItem: sampleItem
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    initialItem: sampleItem
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    initialItem: sampleItem
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    initialItem: discountedItem
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    initialItem: discountedItem,
    isReadOnly: true
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    initialItem: sampleItem
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    initialItem: sampleItem
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    initialItem: {
      ...sampleItem,
      id: 'li-3',
      note: 'Please engrave initials on the left arm.'
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    initialItem: sampleItem,
    withRemove: true
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    initialItem: sampleItem,
    canEditPrice: true
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    initialItem: sampleItem,
    canEditPrice: true,
    maxDiscountPercent: 20
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    initialItem: sampleItem,
    canEditPrice: false
  }
}`,...C.parameters?.docs?.source}}},w=[`Collapsed`,`Expanded`,`Dirty`,`DiscountApplied`,`ReadOnly`,`QuantityValidation`,`DiscountValidation`,`WithNote`,`WithRemove`,`PriceEditing`,`PriceEditingWithCap`,`PriceEditingLocked`]}))();export{f as Collapsed,m as Dirty,h as DiscountApplied,v as DiscountValidation,p as Expanded,x as PriceEditing,C as PriceEditingLocked,S as PriceEditingWithCap,_ as QuantityValidation,g as ReadOnly,y as WithNote,b as WithRemove,w as __namedExportsOrder,l as default};