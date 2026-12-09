import{n as e}from"./chunk-DnJy8xQt.js";import{J as t,Y as n}from"./ActivityFeed-DbO5zlZU.js";import{a as r,r as i}from"./mockApiClient-C_OMm4sO.js";import{u as a,x as o}from"./mock-data-BY2Mh_30.js";import{i as s,n as c,r as l}from"./QuoteView.stories.common-CJIzWSSr.js";function u(e=`success`){let n={...o,status:`change_requested`,change_request:m},r=[...h],a=0;return i({getQuote:async()=>{if(a+=1,e===`new-request`&&a===2){let e={...m,request_id:`request-2`,message:`Could you also update the delivery address?`};n={...n,change_request:e,event_count:(n.event_count??0)+1},r=[...r,{id:101,type:`change_requested`,description:`Change requested`,message:e.message,created_at:e.submitted_at}]}return n},getEvents:async()=>({data:r,metadata:{count:r.length,limit:100},links:{}}),rejectChangeRequest:async(i,a,o)=>{if(e===`conflict`)throw n={...n,event_count:(n.event_count??0)+1},new t(409,`Quote changed`);n={...n,status:`proposed`,message:o,event_count:(n.event_count??0)+1},r=[...r,{id:101,type:`change_request_rejected`,description:`Change request rejected`,message:o,created_at:new Date().toISOString()}]}})}var d,f,p,m,h,g,_,v,y,b;e((()=>{n(),r(),l(),{userEvent:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Pages/QuoteView/Change Requested`,component:c,parameters:{layout:`fullscreen`}},m={request_id:`request-1`,message:`Could you update the delivery date?`,submitted_at:`2026-05-01T10:00:00Z`},h=[...a,{id:100,type:`change_requested`,description:`Change requested`,message:m.message,created_at:m.submitted_at}],g=s({...o,status:`change_requested`},h,{args:{apiClient:u()}}),_=s({...o,status:`change_requested`},h,{args:{apiClient:u(`conflict`)},play:async({canvasElement:e})=>{let t=f(e.ownerDocument.body),n=f(e);await d.click(await n.findByTestId(`quote-view-reject-change-request-cta`)),await d.type(await t.findByRole(`textbox`),`Please contact us to discuss alternatives.`),await d.click(t.getByRole(`button`,{name:`Send message`})),await t.findByText(`Couldn't reject the change request. Please try again.`),await n.findByTestId(`quote-view-reject-change-request-cta`)}}),v=s({...o,status:`change_requested`,change_request:m},h,{args:{apiClient:u(`new-request`)},play:async({canvasElement:e})=>{let t=f(e.ownerDocument.body),n=f(e);await n.findByText(m.message),await d.click(await n.findByTestId(`quote-view-reject-change-request-cta`)),await t.findByText(`Couldn't reject the change request. Please try again.`),await n.findByText(`Could you also update the delivery address?`)}}),y=s({...o,status:`change_requested`},h,{args:{apiClient:u()},play:async({canvasElement:e})=>{let t=f(e.ownerDocument.body),n=f(e);await d.click(await n.findByTestId(`quote-view-reject-change-request-cta`)),await d.type(await t.findByRole(`textbox`),`Thanks for your request. Please contact us to discuss alternatives.`),await d.click(t.getByRole(`button`,{name:`Send message`})),await t.findAllByText(`Change request rejected`)}}),g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`quoteStory({
  ...PROPOSED,
  status: "change_requested"
}, changeRequestEvents, {
  args: {
    apiClient: changeRequestClient()
  }
})`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`quoteStory({
  ...PROPOSED,
  status: "change_requested"
}, changeRequestEvents, {
  args: {
    apiClient: changeRequestClient("conflict")
  },
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    const canvas = within(canvasElement);
    await userEvent.click(await canvas.findByTestId("quote-view-reject-change-request-cta"));
    await userEvent.type(await page.findByRole("textbox"), "Please contact us to discuss alternatives.");
    await userEvent.click(page.getByRole("button", {
      name: "Send message"
    }));
    await page.findByText("Couldn't reject the change request. Please try again.");
    await canvas.findByTestId("quote-view-reject-change-request-cta");
  }
})`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`quoteStory({
  ...PROPOSED,
  status: "change_requested",
  change_request: changeRequest
}, changeRequestEvents, {
  args: {
    apiClient: changeRequestClient("new-request")
  },
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    const canvas = within(canvasElement);
    await canvas.findByText(changeRequest.message);
    await userEvent.click(await canvas.findByTestId("quote-view-reject-change-request-cta"));
    await page.findByText("Couldn't reject the change request. Please try again.");
    await canvas.findByText("Could you also update the delivery address?");
  }
})`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`quoteStory({
  ...PROPOSED,
  status: "change_requested"
}, changeRequestEvents, {
  args: {
    apiClient: changeRequestClient()
  },
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    const canvas = within(canvasElement);
    await userEvent.click(await canvas.findByTestId("quote-view-reject-change-request-cta"));
    await userEvent.type(await page.findByRole("textbox"), "Thanks for your request. Please contact us to discuss alternatives.");
    await userEvent.click(page.getByRole("button", {
      name: "Send message"
    }));
    await page.findAllByText("Change request rejected");
  }
})`,...y.parameters?.docs?.source}}},b=[`ChangeRequested`,`RejectConflict`,`NewerRequest`,`RejectSuccess`]}))();export{g as ChangeRequested,v as NewerRequest,_ as RejectConflict,y as RejectSuccess,b as __namedExportsOrder,p as default};