import{n as e}from"./chunk-DnJy8xQt.js";import{a as t,n,r}from"./play-helpers-BuLkPWcm.js";import{D as i,E as a,O as o,T as s,_ as c,a as l,g as u,h as d,k as f,l as p,m,v as h,w as g,y as _}from"./mock-data-CrzQWppq.js";import{i as v,n as y,r as b}from"./QuoteView.stories.common-CGPY8-db.js";var x,S,C,w,T,E,D,O,k;e((()=>{t(),b(),x={title:`Pages/QuoteView/Draft`,component:y,parameters:{layout:`fullscreen`}},S=v(l,p),C=v(s,d),w=v(o,h,{args:{canEditPrice:!0}}),T=v(i,c),E=v(a,u),D=v(f,_),O=v(g,m,{args:{canShareByLink:!0,canDuplicate:!0},play:async({canvasElement:e})=>{await n(e,{description:`Draft saved automatically – Assign a customer, add items and share this quote when ready.`,buttons:[`quote-view-propose-cta`,`quote-view-send-cta`],hasMenu:!0}),await r(e,[`quote-view-action-accept`,`quote-view-action-print`,`quote-view-action-duplicate`,`quote-view-action-discard`])}}),S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`quoteStory(EMPTY_DRAFT, EVENTS_EMPTY_DRAFT)`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`quoteStory(WITH_CUSTOMER, EVENTS_WITH_CUSTOMER)`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`quoteStory(WITH_MULTIPLE_TAXES, EVENTS_WITH_LINE_ITEMS, {
  args: {
    canEditPrice: true
  }
})`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`quoteStory(WITH_HEADER_NOTE, EVENTS_WITH_HEADER_NOTE)`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`quoteStory(WITH_FOOTER_NOTE, EVENTS_WITH_FOOTER_NOTE)`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`quoteStory(WITH_PERCENTAGE_DISCOUNT, EVENTS_WITH_PERCENTAGE_DISCOUNT)`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`quoteStory(SENDABLE_DRAFT, EVENTS_SENDABLE_DRAFT, {
  args: {
    canShareByLink: true,
    canDuplicate: true
  },
  play: async ({
    canvasElement
  }) => {
    await expectActionBar(canvasElement, {
      description: 'Draft saved automatically – Assign a customer, add items and share this quote when ready.',
      buttons: ['quote-view-propose-cta', 'quote-view-send-cta'],
      hasMenu: true
    });
    await expectQuoteViewMenuItems(canvasElement, ['quote-view-action-accept', 'quote-view-action-print', 'quote-view-action-duplicate', 'quote-view-action-discard']);
  }
})`,...O.parameters?.docs?.source}}},k=[`EmptyDraft`,`WithCustomer`,`WithLineItems`,`WithHeaderNote`,`WithFooterNote`,`WithPercentageDiscount`,`SendableDraft`]}))();export{S as EmptyDraft,O as SendableDraft,C as WithCustomer,E as WithFooterNote,T as WithHeaderNote,w as WithLineItems,D as WithPercentageDiscount,k as __namedExportsOrder,x as default};