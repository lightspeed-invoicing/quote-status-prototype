import{n as e}from"./chunk-DnJy8xQt.js";import{a as t,n,r}from"./play-helpers-BuLkPWcm.js";import{b as i,d as a,u as o,x as s}from"./mock-data-BCW4DvHi.js";import{i as c,n as l,r as u}from"./QuoteView.stories.common-Cq-J0Zab.js";var d,f,p,m,h,g,_;e((()=>{t(),u(),{userEvent:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Pages/QuoteView/Proposed`,component:l,parameters:{layout:`fullscreen`}},m=c(s,o,{args:{canShareByLink:!0,canDuplicate:!0},play:async({canvasElement:e})=>{await n(e,{description:`Awaiting acceptance - You or your customer can accept this quote to create an unfulfilled pickup sale.`,buttons:[`quote-view-edit-quote-cta`,`quote-view-accept-quote-cta`],hasMenu:!0}),await r(e,[`quote-view-action-send`,`quote-view-action-print`,`quote-view-action-duplicate`,`quote-view-action-mark-lost`])}}),h=c(s,o,{args:{canShareByLink:!0,canDuplicate:!0},play:async({canvasElement:e})=>{let t=f(e),r=await t.findByRole(`button`,{name:`Versions`});await d.click(r);let i=(await t.findAllByTestId(`activity-feed-version-row`)).find(e=>e.textContent?.includes(`Version 1`));i&&await d.click(i),await n(e,{description:`Viewing version 1 — read-only.`,buttons:[],hasMenu:!1})}}),g=c(i,a),m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`quoteStory(PROPOSED, EVENTS_HISTORICAL, {
  args: {
    canShareByLink: true,
    canDuplicate: true
  },
  play: async ({
    canvasElement
  }) => {
    await expectActionBar(canvasElement, {
      description: 'Awaiting acceptance - You or your customer can accept this quote to create an unfulfilled pickup sale.',
      buttons: ['quote-view-edit-quote-cta', 'quote-view-accept-quote-cta'],
      hasMenu: true
    });
    await expectQuoteViewMenuItems(canvasElement, ['quote-view-action-send', 'quote-view-action-print', 'quote-view-action-duplicate', 'quote-view-action-mark-lost']);
  }
})`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`quoteStory(PROPOSED, EVENTS_HISTORICAL, {
  args: {
    canShareByLink: true,
    canDuplicate: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const versionsToggle = await canvas.findByRole('button', {
      name: 'Versions'
    });
    await userEvent.click(versionsToggle);
    const versionRows = await canvas.findAllByTestId('activity-feed-version-row');
    const historicalRow = versionRows.find(row => row.textContent?.includes('Version 1'));
    if (historicalRow) {
      await userEvent.click(historicalRow);
    }
    await expectActionBar(canvasElement, {
      description: 'Viewing version 1 — read-only.',
      buttons: [],
      hasMenu: false
    });
  }
})`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`quoteStory(EXPIRED, EVENTS_PROPOSED)`,...g.parameters?.docs?.source}}},_=[`Proposed`,`HistoricalVersion`,`Expired`]}))();export{g as Expired,h as HistoricalVersion,m as Proposed,_ as __namedExportsOrder,p as default};