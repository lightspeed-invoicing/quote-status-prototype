import{n as e}from"./chunk-DnJy8xQt.js";import{a as t,l as n,n as r,p as i,r as a,s as o,u as s}from"./mockApiClient-C_OMm4sO.js";import{f as c,v as l}from"./quote-scenarios-CbRH4D2M.js";import{A as u}from"./mock-data-BY2Mh_30.js";import{c as d,i as f,n as p,o as m,r as h,s as g,t as _}from"./ListingView.stories.common-Cxe7O-do.js";function v(){let e=Array.from({length:120},(e,t)=>n({id:`q-page-${t+1}`,number:t+1,status:t%2==0?`proposed`:`draft`,customer_name:`Customer ${t+1}`,customer_email:`customer-${t+1}@example.com`,total:`${t+1}.00`,valid_until_at:`2040-05-30T00:00:00.000Z`}));return e.forEach((e,t)=>{e.status===`proposed`&&d(e,{line_items:[o({id:`li-page-${t+1}`,product_name:`Product ${t+1}`,sku:`SKU-${t+1}`,quantity:1,base_price:e.total})]})}),a({searchQuotes:async(t={})=>{let n=r(e,t),i=t.after===`page-2`?100:0,a=n.slice(i,i+100);return{data:a,metadata:{count:a.length,limit:100},links:i+100<n.length?{next:`page-2`}:{}}}})}function y(){return a({searchQuotes:async()=>_})}function b(){return a({searchQuotes:async(e={})=>{if(e.outletId)return _;let t=r(p,e);return{data:t,metadata:{count:t.length,limit:100},links:{}}}})}function x(){let e=[...p,A];return a({searchQuotes:async t=>{let n=r(e,t);return{data:n,metadata:{count:n.length,limit:100},links:{}}},getFailedConversionQuotes:async()=>[A]})}var S,C,w,T,E,D,O,k,A,j,M,N,P,F;e((()=>{t(),u(),c(),m(),S={title:`Pages/ListingView`,component:h,tags:[`autodocs`],parameters:{layout:`fullscreen`}},C={args:{apiClient:y()}},w={args:{apiClient:b(),outlets:f,currentOutletId:`outlet-2`}},T={args:{apiClient:g(),outlets:f,canShareByLink:!0,canDuplicate:!0}},E=n({...l,id:`q-change-requested`,number:7,status:`change_requested`,customer_name:`Alice Martin`,customer_email:`alice@example.com`}),d(E),D={args:{apiClient:a({searchQuotes:async e=>{let t=r([...p,E],e);return{data:t,metadata:{count:t.length,limit:100},links:{}}}}),outlets:f}},O=n({...l,id:`q-change-requested-2`,number:8,status:`change_requested`,customer_name:`Grace Hopper`,customer_email:`grace@example.com`}),d(O),k={args:{apiClient:a({searchQuotes:async e=>{let t=r([...p,E,O],e);return{data:t,metadata:{count:t.length,limit:100},links:{}}}}),outlets:f}},A=n({id:`q-conversion-failed`,number:6,status:`accepted`,conversion_status:`failed`,customer_name:`Sophia Nguyen`,customer_email:`sophia@example.com`,project_title:`Garage conversion`,total:`15200.00`}),j={args:{apiClient:x()}},M={args:{apiClient:v(),canShareByLink:!0}},N={args:{apiClient:s()}},P={args:{apiClient:i(`searchQuotes`,`Internal server error (500)`)}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    apiClient: emptyClient()
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    apiClient: outletFilterClient(),
    outlets: STORY_OUTLETS,
    currentOutletId: 'outlet-2'
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    apiClient: loadedClient(),
    outlets: STORY_OUTLETS,
    canShareByLink: true,
    canDuplicate: true
  }
}`,...T.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    apiClient: createMockApiClient({
      searchQuotes: async params => {
        const data = applyMockSearchFilter([...FIVE_ROW_FIXTURE, CHANGE_REQUESTED_SUMMARY], params);
        return {
          data,
          metadata: {
            count: data.length,
            limit: 100
          },
          links: {}
        };
      }
    }),
    outlets: STORY_OUTLETS
  }
}`,...D.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    apiClient: createMockApiClient({
      searchQuotes: async params => {
        const data = applyMockSearchFilter([...FIVE_ROW_FIXTURE, CHANGE_REQUESTED_SUMMARY, SECOND_CHANGE_REQUESTED_SUMMARY], params);
        return {
          data,
          metadata: {
            count: data.length,
            limit: 100
          },
          links: {}
        };
      }
    }),
    outlets: STORY_OUTLETS
  }
}`,...k.parameters?.docs?.source},description:{story:`Reject or mark a quote as lost and the Change requested number goes down.`,...k.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    apiClient: conversionFailureClient()
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    apiClient: paginatedClient(),
    canShareByLink: true
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    apiClient: pendingSearchClient()
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    apiClient: rejectingClient('searchQuotes', 'Internal server error (500)')
  }
}`,...P.parameters?.docs?.source}}},F=[`Empty`,`OutletFilterEmpty`,`Loaded`,`ChangeRequested`,`ChangeRequestedCount`,`ConversionFailure`,`Paginated`,`Loading`,`Error`]}))();export{D as ChangeRequested,k as ChangeRequestedCount,j as ConversionFailure,C as Empty,P as Error,T as Loaded,N as Loading,w as OutletFilterEmpty,M as Paginated,F as __namedExportsOrder,S as default};