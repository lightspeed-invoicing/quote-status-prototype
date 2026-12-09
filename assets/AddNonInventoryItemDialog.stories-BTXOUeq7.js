import{a as e,n as t}from"./chunk-DnJy8xQt.js";import{t as n}from"./react-DcPxkuoG.js";import{t as r}from"./jsx-runtime-D61dOsBL.js";import{f as i,p as a}from"./ActivityFeed-w5atPtWm.js";function o({initialOpen:e=!0,holdCreating:t=!1,alwaysFail:n=!1}){let[r,a]=(0,s.useState)(e);return(0,c.jsxs)(`div`,{children:[!r&&(0,c.jsx)(`button`,{type:`button`,onClick:()=>a(!0),children:`Re-open dialog`}),(0,c.jsx)(i,{opened:r,onClose:()=>a(!1),onCreate:t?()=>new Promise(()=>{}):n?async()=>{throw Error(`A product named "Freight fee" already exists`)}:async()=>{await new Promise(e=>setTimeout(e,800)),a(!1)}})]})}var s,c,l,u,d,f,p,m,h,g,_,v;t((()=>{s=e(n(),1),a(),c=r(),{within:l,userEvent:u}=__STORYBOOK_MODULE_TEST__,d={title:`Composites/AddNonInventoryItemDialog`,component:o,tags:[`autodocs`],parameters:{layout:`fullscreen`}},f=async(e,t)=>{let n=(await l(e).findByTestId(`add-non-inventory-item-dialog-name`)).querySelector(`input`);if(!n)throw Error(`Name input not found`);return await u.type(n,t),n},p={args:{}},m={args:{},play:async({canvasElement:e})=>{let t=await f(e,`x`);await u.clear(t)}},h=async({canvasElement:e})=>{await f(e,`Freight fee`);let t=await l(e).findByTestId(`add-non-inventory-item-dialog-add`);await u.click(t)},g={args:{alwaysFail:!0},play:h},_={args:{holdCreating:!0},play:h},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...p.parameters?.docs?.source},description:{story:`Default empty state for the add non-inventory item dialog.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {},
  play: async ({
    canvasElement
  }) => {
    const input = await typeIntoName(canvasElement, 'x');
    await userEvent.clear(input);
  }
}`,...m.parameters?.docs?.source},description:{story:`Validation error state when the item name is cleared.`,...m.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    alwaysFail: true
  },
  play: submitFreightFee
}`,...g.parameters?.docs?.source},description:{story:`API error state when creating a non-inventory item fails.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    holdCreating: true
  },
  play: submitFreightFee
}`,..._.parameters?.docs?.source},description:{story:`In-flight submission state with disabled buttons.`,..._.parameters?.docs?.description}}},v=[`Default`,`ValidationError`,`ApiError`,`Sending`]}))();export{g as ApiError,p as Default,_ as Sending,m as ValidationError,v as __namedExportsOrder,d as default};