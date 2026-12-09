import{a as e,n as t}from"./chunk-DnJy8xQt.js";import{t as n}from"./react-DcPxkuoG.js";import{t as r}from"./jsx-runtime-D61dOsBL.js";import{n as i,t as a}from"./ActivityFeed-Ds9ARLdj.js";import{a as o,o as s}from"./mockApiClient-Dvg2BnlS.js";function c({events:e}){return(0,d.jsxs)(`div`,{className:`p-4`,children:[(0,d.jsx)(`p`,{className:`mb-4 typography-body-sm text-neutral-soft`,children:`Quote canvas (rest of canvas renders normally):`}),e!==null&&(0,d.jsx)(a,{events:e})]})}function l(){let[e,t]=(0,u.useState)(3);return(0,d.jsx)(a,{events:O,versions:D,activeVersion:e,currentVersion:3,onVersionSelect:t})}var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;t((()=>{u=e(n(),1),o(),i(),d=r(),f={now:`2026-04-30T14:00:00.000Z`,oneHour:`2026-04-30T13:00:00.000Z`,yesterday:`2026-04-29T10:00:00.000Z`,twoDays:`2026-04-28T09:00:00.000Z`,fiveDays:`2026-04-25T08:00:00.000Z`,tenDays:`2026-04-20T10:00:00.000Z`},p=[{id:11,type:`customer_assigned`,description:`Customer assigned: Alice Martin`,created_at:f.now},{id:9,type:`version_created`,description:`Version 2 created`,created_at:f.yesterday},{id:8,type:`quote_lost`,description:`Quote marked as lost`,created_at:f.yesterday},{id:5,type:`quote_accepted`,description:`Quote accepted by customer`,created_at:f.fiveDays},{id:4,type:`notes_set`,description:`Notes updated`,created_at:f.fiveDays},{id:3,type:`quote_viewed`,description:`Quote viewed by customer`,created_at:f.fiveDays},{id:2,type:`quote_sent`,description:`Quote sent`,created_at:f.tenDays},{id:1,type:`quote_created`,description:`Quote created`,created_at:f.tenDays}],m=[{id:4,type:`line_item_added`,...s(`Monitor Arm`),created_at:f.oneHour},{id:3,type:`line_item_added`,...s(`Throw Pillow`),created_at:f.oneHour},{id:2,type:`line_item_added`,...s(`Throw Pillow`),created_at:f.yesterday},{id:1,type:`quote_created`,description:`Quote created`,created_at:f.tenDays}],h=[{id:1,type:`quote_created`,description:`Quote created`,created_at:f.tenDays}],g=[{id:2,type:`future_event_type`,description:`Automated review triggered`,created_at:f.oneHour},{id:1,type:`quote_created`,description:`Quote created`,created_at:f.tenDays}],_=[{id:2,type:`quote_sent`,description:`Quote sent`,created_at:f.oneHour,public_url:`https://quotes.example.com/q/abc123xyz`},{id:1,type:`quote_created`,description:`Quote created`,created_at:f.tenDays}],v=[{id:2,type:`quote_proposed`,description:`Quote link copied`,created_at:f.oneHour,public_url:`https://quotes.example.com/q/abc123xyz`},{id:1,type:`quote_created`,description:`Quote created`,created_at:f.tenDays}],y=`https://quotes.example.com/q/abc123xyz`,b=[{id:2,type:`quote_sent`,description:`Quote sent`,public_url:y,created_at:f.fiveDays},{id:1,type:`quote_created`,description:`Quote created`,created_at:f.tenDays}],x=[{id:5,type:`version_created`,description:`Quote sent to ada@example.com`,message:`Updated the sofa colour as requested.`,email_sent:!0,public_url:y,created_at:f.yesterday},{id:4,type:`change_requested`,description:`Change requested`,message:`Could you change the sofa colour?`,created_at:f.twoDays},...b],S=[{id:5,type:`change_request_rejected`,description:`Change request rejected`,message:`Sorry, we cannot accommodate that change.`,created_at:f.yesterday},{id:4,type:`change_requested`,description:`Change requested`,message:`Could you change the sofa colour?`,created_at:f.twoDays},...b],C=[{id:5,type:`change_request_rejected`,description:`Change request rejected`,created_at:f.yesterday},{id:4,type:`change_requested`,description:`Change requested`,message:`Could you change the sofa colour?`,created_at:f.twoDays},...b],w=[{id:2,type:`deposit_paid`,description:`Payment applied to sale`,created_at:f.oneHour},{id:1,type:`quote_created`,description:`Quote created`,created_at:f.tenDays}],T=[{id:2,type:`sale_ref_recorded`,description:`Sale reference recorded`,sale_ref:`sale-ref-123`,sale_number:`12345`,created_at:f.oneHour},{id:1,type:`quote_accepted`,description:`Quote accepted by customer`,created_at:f.yesterday}],E=Array.from({length:9},(e,t)=>({id:100-t,type:t===0?`quote_viewed`:`notes_set`,description:`Activity entry #${100-t}`,created_at:new Date(Date.parse(f.now)-t*6e4*30).toISOString()})),D=[{version:3,date:f.now,wasSent:!1,totalLabel:`$2,499.00`,lineItemCount:5},{version:2,date:f.yesterday,wasSent:!0,totalLabel:`$2,199.00`,lineItemCount:4},{version:1,date:f.tenDays,wasSent:!0,totalLabel:`$1,499.00`,lineItemCount:1}],O=[{id:3,type:`version_created`,description:`Version 3 created`,created_at:f.now},{id:2,type:`quote_sent`,description:`Quote sent`,created_at:f.yesterday},{id:1,type:`quote_created`,description:`Quote created`,created_at:f.tenDays}],k={title:`Composites/ActivityFeed`,component:a,tags:[`autodocs`],parameters:{layout:`padded`}},A={args:{events:p}},j={args:{events:m}},M={args:{events:h}},N={args:{events:g}},P={args:{events:_}},F={args:{events:v}},I={args:{events:x}},L={args:{events:S}},R={args:{events:C}},z={args:{events:w}},B={args:{events:T,getSaleUrl:e=>`/sales/all?id=${encodeURIComponent(e)}`}},V={args:{events:[{id:2,type:`sale_ref_recorded`,description:`Sale reference recorded`,sale_ref:`sale-ref-123`,created_at:f.oneHour},{id:1,type:`quote_accepted`,description:`Quote accepted by customer`,created_at:f.yesterday}],getSaleUrl:e=>`/sales/all?id=${encodeURIComponent(e)}`}},H={args:{events:E}},U={render:()=>(0,d.jsx)(c,{events:null})},W={render:()=>(0,d.jsx)(l,{})},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    events: POPULATED_EVENTS
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    events: BUNDLED_EVENTS
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    events: SINGLE_EVENT
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    events: UNKNOWN_EVENT
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    events: QUOTE_SENT_WITH_URL_EVENTS
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    events: QUOTE_PROPOSED_WITH_URL_EVENTS
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    events: CHANGE_REQUEST_REPLIED_EVENTS
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    events: CHANGE_REQUEST_REJECTED_EVENTS
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    events: CHANGE_REQUEST_REJECTED_WITHOUT_MESSAGE_EVENTS
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    events: DEPOSIT_PAID_EVENTS
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    events: SALE_CREATED_EVENTS,
    getSaleUrl: saleRef => \`/sales/all?id=\${encodeURIComponent(saleRef)}\`
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    events: [{
      id: 2,
      type: 'sale_ref_recorded',
      description: 'Sale reference recorded',
      sale_ref: 'sale-ref-123',
      created_at: T.oneHour
    }, {
      id: 1,
      type: 'quote_accepted',
      description: 'Quote accepted by customer',
      created_at: T.yesterday
    }],
    getSaleUrl: saleRef => \`/sales/all?id=\${encodeURIComponent(saleRef)}\`
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    events: PAGINATED_EVENTS
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => <SilentFailureDemo events={null} />
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => <VersionsDemo />
}`,...W.parameters?.docs?.source}}},G=[`PopulatedFeed`,`ConsecutiveBundling`,`SingleEvent`,`UnknownEventType`,`QuoteSentWithPublicUrl`,`QuoteSharedByLink`,`ChangeRequestReplied`,`ChangeRequestRejected`,`ChangeRequestRejectedWithoutMessage`,`DepositPaidOverride`,`SaleCreated`,`SaleCreatedWithoutNumber`,`WithPagination`,`SilentFailure`,`WithVersions`]}))();export{L as ChangeRequestRejected,R as ChangeRequestRejectedWithoutMessage,I as ChangeRequestReplied,j as ConsecutiveBundling,z as DepositPaidOverride,A as PopulatedFeed,P as QuoteSentWithPublicUrl,F as QuoteSharedByLink,B as SaleCreated,V as SaleCreatedWithoutNumber,U as SilentFailure,M as SingleEvent,N as UnknownEventType,H as WithPagination,W as WithVersions,G as __namedExportsOrder,k as default};