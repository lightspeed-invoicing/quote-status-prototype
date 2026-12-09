import{n as e}from"./chunk-DnJy8xQt.js";import{a as t,n}from"./play-helpers-BuLkPWcm.js";import{S as r,f as i}from"./mock-data-DNGVcdzw.js";import{i as a,n as o,r as s}from"./QuoteView.stories.common-D67ph7Sn.js";var c,l,u;e((()=>{t(),s(),c={title:`Pages/QuoteView/Lost`,component:o,parameters:{layout:`fullscreen`}},l=a(r,i,{args:{canDuplicate:!0},play:async({canvasElement:e})=>{await n(e,{description:`This quote was lost.`,buttons:[`quote-view-duplicate-standalone-cta`,`quote-view-print-standalone-cta`],hasMenu:!1})}}),l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`quoteStory(READ_ONLY, EVENTS_READ_ONLY, {
  args: {
    canDuplicate: true
  },
  play: async ({
    canvasElement
  }) => {
    await expectActionBar(canvasElement, {
      description: 'This quote was lost.',
      buttons: ['quote-view-duplicate-standalone-cta', 'quote-view-print-standalone-cta'],
      hasMenu: false
    });
  }
})`,...l.parameters?.docs?.source}}},u=[`Lost`]}))();export{l as Lost,u as __namedExportsOrder,c as default};