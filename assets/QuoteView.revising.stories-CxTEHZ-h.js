import{n as e}from"./chunk-DnJy8xQt.js";import{a as t,n,r}from"./play-helpers-BuLkPWcm.js";import{C as i,p as a}from"./mock-data-BCW4DvHi.js";import{i as o,n as s,r as c}from"./QuoteView.stories.common-Cq-J0Zab.js";var l,u,d;e((()=>{t(),c(),l={title:`Pages/QuoteView/Revising`,component:s,parameters:{layout:`fullscreen`}},u=o(i,a,{play:async({canvasElement:e})=>{await n(e,{description:`Editing this quote. The customer cannot accept it until you update or discard.`,buttons:[`quote-view-discard-revision-cta`,`quote-view-update-quote-cta`],hasMenu:!0}),await r(e,[`quote-view-action-print`])}}),u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`quoteStory(REVISING, EVENTS_REVISING, {
  play: async ({
    canvasElement
  }) => {
    await expectActionBar(canvasElement, {
      description: 'Editing this quote. The customer cannot accept it until you update or discard.',
      buttons: ['quote-view-discard-revision-cta', 'quote-view-update-quote-cta'],
      hasMenu: true
    });
    await expectQuoteViewMenuItems(canvasElement, ['quote-view-action-print']);
  }
})`,...u.parameters?.docs?.source}}},d=[`Revising`]}))();export{u as Revising,d as __namedExportsOrder,l as default};