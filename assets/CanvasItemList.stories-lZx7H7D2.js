import{a as e,n as t}from"./chunk-DnJy8xQt.js";import{t as n}from"./react-DcPxkuoG.js";import{t as r}from"./jsx-runtime-D61dOsBL.js";import{v as i,y as a}from"./ActivityFeed-DYtWe7Ht.js";function o({initialItems:e,isReadOnly:t=!1,disabled:n,withRemove:r=!1,canEditPrice:a=!1,maxDiscountPercent:o=0}){let[l,u]=(0,s.useState)(e);return(0,c.jsx)(i,{items:l,isReadOnly:t,disabled:n,canEditPrice:a,maxDiscountPercent:o,onRearrange:e=>u(e),onLineItemApply:(e,t)=>{u(n=>n.map(n=>n.id===e?{...n,quantity:t.quantity,unitPrice:t.isMarkup?t.unitPrice:n.unitPrice,discountPercent:t.discountPercent,lineSubtotal:Math.round(t.unitPrice*t.quantity*100)/100}:n))},onLineItemRemove:r?e=>u(t=>t.filter(t=>t.id!==e)):void 0})}var s,c,l,u,d,f,p,m,h,g,_,v,y;t((()=>{s=e(n(),1),a(),c=r(),l={title:`Composites/CanvasItemList`,component:o,tags:[`autodocs`]},u={type:`line_item`,id:`li-1`,productName:`Haven Sofa — Slate Grey`,sku:`HS-SG-001`,quantity:2,basePrice:649.5,unitPrice:649.5,discountPercent:0,lineSubtotal:1299},d={type:`line_item`,id:`li-2`,productName:`Throw Pillow Set`,sku:`TP-001`,quantity:1,basePrice:89.99,unitPrice:89.99,discountPercent:10,lineSubtotal:80.99},f={type:`line_item`,id:`li-3`,productName:`Brass Floor Lamp`,sku:`BFL-2`,quantity:1,basePrice:215,unitPrice:215,discountPercent:0,lineSubtotal:215},p={args:{initialItems:[]}},m={args:{initialItems:[u],withRemove:!0}},h={args:{initialItems:[u,d,f],withRemove:!0}},g={args:{initialItems:[u,d,f],disabled:!0}},_={args:{initialItems:[u,d,f],isReadOnly:!0}},v={args:{initialItems:[u,d,f],canEditPrice:!0,withRemove:!0}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    initialItems: []
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    initialItems: [sofa],
    withRemove: true
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    initialItems: [sofa, pillow, lamp],
    withRemove: true
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    initialItems: [sofa, pillow, lamp],
    disabled: true
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    initialItems: [sofa, pillow, lamp],
    isReadOnly: true
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    initialItems: [sofa, pillow, lamp],
    canEditPrice: true,
    withRemove: true
  }
}`,...v.parameters?.docs?.source}}},y=[`Empty`,`SingleItem`,`ThreeItems`,`Disabled`,`ReadOnly`,`PriceEditing`]}))();export{g as Disabled,p as Empty,v as PriceEditing,_ as ReadOnly,m as SingleItem,h as ThreeItems,y as __namedExportsOrder,l as default};