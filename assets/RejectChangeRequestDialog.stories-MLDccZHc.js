import{n as e}from"./chunk-DnJy8xQt.js";import{n as t,t as n}from"./RejectChangeRequestDialog-Bt_subGc.js";var r,i,a,o,s,c,l,u;e((()=>{t(),{userEvent:r,within:i}=__STORYBOOK_MODULE_TEST__,a={title:`Composites/RejectChangeRequestDialog`,component:n,args:{onClose:()=>{},onReject:async()=>{}}},o={},s={play:async({canvasElement:e})=>{let t=i(e.ownerDocument.body);await r.type(await t.findByRole(`textbox`),`Thanks for your request. Please contact us to discuss alternatives.`)}},c={play:async({canvasElement:e})=>{let t=i(e.ownerDocument.body);await r.click(await t.findByRole(`textbox`)),await r.paste(`a`.repeat(1e3))}},l={args:{onReject:()=>new Promise(()=>{})},play:async({canvasElement:e})=>{let t=i(e.ownerDocument.body);await r.type(await t.findByRole(`textbox`),`Please contact us to discuss alternatives.`),await r.click(t.getByRole(`button`,{name:`Send message`}))}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.type(await page.findByRole('textbox'), 'Thanks for your request. Please contact us to discuss alternatives.');
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(await page.findByRole('textbox'));
    await userEvent.paste('a'.repeat(1000));
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    onReject: () => new Promise<void>(() => {})
  },
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.type(await page.findByRole('textbox'), 'Please contact us to discuss alternatives.');
    await userEvent.click(page.getByRole('button', {
      name: 'Send message'
    }));
  }
}`,...l.parameters?.docs?.source}}},u=[`Empty`,`WithMessage`,`CharacterLimitReached`,`Sending`]}))();export{c as CharacterLimitReached,o as Empty,l as Sending,s as WithMessage,u as __namedExportsOrder,a as default};