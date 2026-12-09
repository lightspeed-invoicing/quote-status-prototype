import{a as e,n as t}from"./chunk-DnJy8xQt.js";import{t as n}from"./react-DcPxkuoG.js";import{t as r}from"./jsx-runtime-D61dOsBL.js";import{L as i,R as a}from"./ActivityFeed-w5atPtWm.js";import{a as o,t as s}from"./play-helpers-BuLkPWcm.js";import{f as c,h as l}from"./quote-scenarios-3_qFM52X.js";function u({displayState:e=l(),initialOpen:t=!0,holdSending:n=!1,canShareByLink:r=!1,holdProposing:a=!1}){let[o,s]=(0,d.useState)(t);return(0,f.jsxs)(`div`,{children:[!o&&(0,f.jsx)(`button`,{type:`button`,onClick:()=>s(!0),children:`Re-open dialog`}),(0,f.jsx)(i,{displayState:e,opened:o,onClose:()=>s(!1),onSend:n?()=>new Promise(()=>{}):async()=>{await new Promise(e=>setTimeout(e,800)),s(!1)},onPropose:a?()=>new Promise(()=>{}):async()=>l({status:`proposed`,publicUrl:`https://quotes.example.com/q/q-1`}),onLinkCopied:()=>s(!1),canShareByLink:r})]})}var d,f,p,m,h,g,_,v,y,b,x,S,C,w;t((()=>{d=e(n(),1),a(),o(),c(),f=r(),p={title:`Composites/SendQuoteDialog`,component:u,tags:[`autodocs`],parameters:{layout:`fullscreen`}},m={args:{displayState:l()}},h={args:{displayState:l({status:`proposed`})}},g={args:{displayState:l({customerName:void 0,customerEmail:void 0,canvasItems:[]})}},_={args:{displayState:l(),holdSending:!0}},v={args:{displayState:l({total:1e3,deposit:{type:`percentage`,amount:25}})}},y={args:{displayState:l({customerEmail:void 0})}},b={args:{displayState:l({status:`proposed`,customerEmail:void 0})}},x={args:{canShareByLink:!0}},S={args:{canShareByLink:!0},play:s({text:`Shareable link`})},C={args:{canShareByLink:!0,holdProposing:!0},play:s({text:`Shareable link`},`send-quote-dialog-send`)},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    displayState: makeDialogDisplayState()
  }
}`,...m.parameters?.docs?.source},description:{story:`Default send flow with assigned customer and line item.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    displayState: makeDialogDisplayState({
      status: 'proposed'
    })
  }
}`,...h.parameters?.docs?.source},description:{story:`Resend dialog variant for proposed quotes.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    displayState: makeDialogDisplayState({
      customerName: undefined,
      customerEmail: undefined,
      canvasItems: []
    })
  }
}`,...g.parameters?.docs?.source},description:{story:`Validation errors for missing customer and empty line items.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    displayState: makeDialogDisplayState(),
    holdSending: true
  }
}`,..._.parameters?.docs?.source},description:{story:`In-flight sending state with disabled buttons.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    displayState: makeDialogDisplayState({
      total: 1000,
      deposit: {
        type: 'percentage',
        amount: 25
      }
    })
  }
}`,...v.parameters?.docs?.source},description:{story:`Send dialog with configured percentage deposit.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    displayState: makeDialogDisplayState({
      customerEmail: undefined
    })
  }
}`,...y.parameters?.docs?.source},description:{story:`Send dialog for a customer without an email address.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    displayState: makeDialogDisplayState({
      status: 'proposed',
      customerEmail: undefined
    })
  }
}`,...b.parameters?.docs?.source},description:{story:`Resend dialog for a customer without an email address.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    canShareByLink: true
  }
}`,...x.parameters?.docs?.source},description:{story:`Share dialog with both email and shareable link options.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    canShareByLink: true
  },
  play: clickSequence({
    text: 'Shareable link'
  })
}`,...S.parameters?.docs?.source},description:{story:`Share dialog with shareable link method active.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    canShareByLink: true,
    holdProposing: true
  },
  play: clickSequence({
    text: 'Shareable link'
  }, 'send-quote-dialog-send')
}`,...C.parameters?.docs?.source},description:{story:`In-flight shareable link generation state.`,...C.parameters?.docs?.description}}},w=[`Default`,`ResendVariant`,`WithValidationErrors`,`Sending`,`WithPercentageDeposit`,`WithEmptyEmail`,`ResendWithEmptyEmail`,`ShareQuote`,`ShareableLink`,`ShareableLinkSending`]}))();export{m as Default,h as ResendVariant,b as ResendWithEmptyEmail,_ as Sending,x as ShareQuote,S as ShareableLink,C as ShareableLinkSending,y as WithEmptyEmail,v as WithPercentageDeposit,g as WithValidationErrors,w as __namedExportsOrder,p as default};