import{n as e}from"./chunk-DnJy8xQt.js";import{K as t,M as n}from"./ActivityFeed-7AnIu-eR.js";import{a as r,i,t as a}from"./play-helpers-BuLkPWcm.js";import{o,r as s,s as c}from"./ListingView.stories.common-BILuID9e.js";function l(e){return{args:{apiClient:c(),canShareByLink:!0,canDuplicate:!0},play:a(t(`quote-table-row-${e}`))}}var u,d,f,p,m,h,g,_;e((()=>{n(),r(),o(),u={title:`Pages/ListingView/Action Menus`,component:s,parameters:{layout:`fullscreen`}},d=l(`q-draft-1`),f=l(`q-revising-1`),p=l(`q-proposed-1`),m=l(`q-accepted-1`),h=l(`q-lost-1`),g={args:{apiClient:c(),isConvertToSaleQuickActionFeatureEnabled:!0,openSale:()=>void 0},play:a(`quote-table-row-q-draft-1-quick-action-accept`,async({canvasElement:e})=>{await i(e,`accept-quote-dialog-confirm`)})},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`listingMenuStory('q-draft-1')`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`listingMenuStory('q-revising-1')`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`listingMenuStory('q-proposed-1')`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`listingMenuStory('q-accepted-1')`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`listingMenuStory('q-lost-1')`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    apiClient: loadedClient(),
    isConvertToSaleQuickActionFeatureEnabled: true,
    openSale: () => undefined
  },
  play: clickSequence('quote-table-row-q-draft-1-quick-action-accept', async ({
    canvasElement
  }) => {
    await findByTestIdInPage(canvasElement, 'accept-quote-dialog-confirm');
  })
}`,...g.parameters?.docs?.source}}},_=[`Draft`,`Revising`,`Proposed`,`Accepted`,`Lost`,`WithQuickAction`]}))();export{m as Accepted,d as Draft,h as Lost,p as Proposed,f as Revising,g as WithQuickAction,_ as __namedExportsOrder,u as default};