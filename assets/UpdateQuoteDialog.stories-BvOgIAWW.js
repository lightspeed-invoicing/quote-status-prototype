import{a as e,n as t}from"./chunk-DnJy8xQt.js";import{t as n}from"./react-DcPxkuoG.js";import{t as r}from"./jsx-runtime-D61dOsBL.js";import{N as i,P as a}from"./ActivityFeed-ChzpMjV-.js";import{a as o,t as s}from"./play-helpers-BuLkPWcm.js";import{f as c,g as l}from"./quote-scenarios-CCOzGcRu.js";function u({displayState:e=l(),initialOpen:t=!0,canShareByLink:n=!1,holdProposing:r=!1}){let[a,o]=(0,d.useState)(t);return(0,f.jsxs)(`div`,{children:[!a&&(0,f.jsx)(`button`,{type:`button`,onClick:()=>o(!0),children:`Re-open dialog`}),(0,f.jsx)(i,{displayState:e,opened:a,onClose:()=>o(!1),onUpdate:async()=>{await new Promise(e=>setTimeout(e,800)),o(!1)},onPropose:r?()=>new Promise(()=>{}):async()=>l({status:`proposed`,publicUrl:`https://quotes.example.com/q/q-1`}),onLinkCopied:()=>o(!1),canShareByLink:n})]})}var d,f,p,m,h,g,_,v,y,b,x,S,C;t((()=>{d=e(n(),1),a(),o(),c(),f=r(),p={title:`Composites/UpdateQuoteDialog`,component:u,tags:[`autodocs`],parameters:{layout:`fullscreen`}},m={args:{displayState:l()}},h={args:{displayState:l({customerName:void 0,customerEmail:void 0,canvasItems:[]})}},g={render:()=>(0,f.jsx)(i,{displayState:l(),opened:!0,onClose:()=>{},onUpdate:()=>new Promise(()=>{})})},_={args:{displayState:l({total:1e3,deposit:{type:`percentage`,amount:25}})}},v={args:{displayState:l({total:1e3,deposit:{type:`fixed`,amount:200}})}},y={args:{displayState:l({customerEmail:void 0})}},b={args:{canShareByLink:!0}},x={args:{canShareByLink:!0},play:s({text:`Shareable link`})},S={args:{canShareByLink:!0,holdProposing:!0},play:s({text:`Shareable link`},`update-quote-dialog-update-and-send`)},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    displayState: makeDialogDisplayState()
  }
}`,...m.parameters?.docs?.source},description:{story:`Default update flow with assigned customer and line item.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    displayState: makeDialogDisplayState({
      customerName: undefined,
      customerEmail: undefined,
      canvasItems: []
    })
  }
}`,...h.parameters?.docs?.source},description:{story:`Validation errors for missing customer and empty line items.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => {
    const ds = makeDialogDisplayState();
    return <UpdateQuoteDialog displayState={ds} opened onClose={() => {}} onUpdate={() => new Promise(() => {})} />;
  }
}`,...g.parameters?.docs?.source},description:{story:`In-flight updating state with disabled buttons.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    displayState: makeDialogDisplayState({
      total: 1000,
      deposit: {
        type: 'percentage',
        amount: 25
      }
    })
  }
}`,..._.parameters?.docs?.source},description:{story:`Quote with a configured percentage deposit.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    displayState: makeDialogDisplayState({
      total: 1000,
      deposit: {
        type: 'fixed',
        amount: 200
      }
    })
  }
}`,...v.parameters?.docs?.source},description:{story:`Quote with a fixed deposit amount.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    displayState: makeDialogDisplayState({
      customerEmail: undefined
    })
  }
}`,...y.parameters?.docs?.source},description:{story:`Update dialog for a customer without an email address.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    canShareByLink: true
  }
}`,...b.parameters?.docs?.source},description:{story:`Update dialog with both email and shareable link options.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    canShareByLink: true
  },
  play: clickSequence({
    text: 'Shareable link'
  })
}`,...x.parameters?.docs?.source},description:{story:`Shareable-link method selected for an updated quote.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    canShareByLink: true,
    holdProposing: true
  },
  play: clickSequence({
    text: 'Shareable link'
  }, 'update-quote-dialog-update-and-send')
}`,...S.parameters?.docs?.source},description:{story:`Link-share update frozen while the propose request is in flight.`,...S.parameters?.docs?.description}}},C=[`Default`,`WithValidationErrors`,`Updating`,`WithPercentageDeposit`,`WithFixedDeposit`,`WithEmptyEmail`,`ShareUpdatedQuote`,`ShareUpdatedQuoteByLink`,`ShareUpdatedQuoteByLinkSending`]}))();export{m as Default,b as ShareUpdatedQuote,x as ShareUpdatedQuoteByLink,S as ShareUpdatedQuoteByLinkSending,g as Updating,y as WithEmptyEmail,v as WithFixedDeposit,_ as WithPercentageDeposit,h as WithValidationErrors,C as __namedExportsOrder,p as default};