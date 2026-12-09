import{n as e}from"./chunk-DnJy8xQt.js";import{t}from"./jsx-runtime-D61dOsBL.js";import{a as n,n as r,r as i}from"./play-helpers-BuLkPWcm.js";import{n as a,o,r as s,s as c}from"./mock-data-CRMnpQfj.js";import{i as l,n as u,r as d,t as f}from"./QuoteView.stories.common-CoYPk-9w.js";var p,m,h,g,_,v,y,b;e((()=>{n(),d(),p=t(),{within:m,userEvent:h}=__STORYBOOK_MODULE_TEST__,g={title:`Pages/QuoteView/Accepted`,component:u,parameters:{layout:`fullscreen`}},_=l(s,o,{args:{getSaleUrl:e=>`/sales/all?id=${encodeURIComponent(e)}`,canDuplicate:!0},play:async({canvasElement:e})=>{await r(e,{description:`This quote was accepted and converted into a sale.`,buttons:[`quote-view-print-standalone-cta`,`quote-view-go-to-sale-cta`],hasMenu:!0}),await i(e,[`quote-view-action-duplicate`])}}),v=l(a,c),y={render:()=>(0,p.jsx)(f,{}),play:async({canvasElement:e})=>{let t=m(e);await h.click(await t.findByTestId(`quote-view-accept-quote-cta`));let n=m(e.ownerDocument.body);await h.click(await n.findByTestId(`accept-quote-dialog-confirm`)),await n.findByTestId(`quote-view-go-to-sale-cta`,{},{timeout:5e3}),await n.findByText(/was accepted\. Sale #12345 created\./,{},{timeout:5e3}),await n.findByRole(`link`,{name:`#12345`},{timeout:5e3})}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`quoteStory(ACCEPTED_WITH_PAYMENT, EVENTS_ACCEPTED, {
  args: {
    getSaleUrl: saleRef => \`/sales/all?id=\${encodeURIComponent(saleRef)}\`,
    canDuplicate: true
  },
  play: async ({
    canvasElement
  }) => {
    await expectActionBar(canvasElement, {
      description: 'This quote was accepted and converted into a sale.',
      buttons: ['quote-view-print-standalone-cta', 'quote-view-go-to-sale-cta'],
      hasMenu: true
    });
    await expectQuoteViewMenuItems(canvasElement, ['quote-view-action-duplicate']);
  }
})`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`quoteStory(ACCEPTED_WITH_NOTES, EVENTS_ACCEPTED_WITH_NOTES)`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <AcceptanceWithSaleToastDemo />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(await canvas.findByTestId('quote-view-accept-quote-cta'));
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(await page.findByTestId('accept-quote-dialog-confirm'));
    await page.findByTestId('quote-view-go-to-sale-cta', {}, {
      timeout: 5000
    });
    await page.findByText(/was accepted\\. Sale #12345 created\\./, {}, {
      timeout: 5000
    });
    await page.findByRole('link', {
      name: '#12345'
    }, {
      timeout: 5000
    });
  }
}`,...y.parameters?.docs?.source}}},b=[`Accepted`,`AcceptedWithNotes`,`AcceptanceWithSaleToast`]}))();export{y as AcceptanceWithSaleToast,_ as Accepted,v as AcceptedWithNotes,b as __namedExportsOrder,g as default};