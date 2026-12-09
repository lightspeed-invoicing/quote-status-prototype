import{a as e,n as t}from"./chunk-DnJy8xQt.js";import{t as n}from"./react-DcPxkuoG.js";import{t as r}from"./jsx-runtime-D61dOsBL.js";import{o as i,s as a}from"./ActivityFeed-w5atPtWm.js";import{d as o,m as s,o as c,r as l}from"./mockApiClient-CLCKgQU_.js";import{A as u,F as d,I as f,L as p}from"./mock-data-DNGVcdzw.js";function m(){return l()}function h(){return l({async getFeatureFlags(){return{flags:{invoicing_quotes_quick_action:!0}}}})}function g({rowId:e,...t}){return(0,_.useEffect)(()=>{let t=!1;function n(){if(t)return;let r=document.querySelector(`[data-testid="quote-table-row-activation-${e}"]`);if(r){r.click();return}requestAnimationFrame(n)}return n(),()=>{t=!0}},[e]),(0,v.jsx)(i,{...t})}var _,v,y,b,x,S,C,w,T,E;t((()=>{_=e(n(),1),a(),c(),u(),v=r(),p(),y={title:`Root/QuoteWidget`,component:i,tags:[`autodocs`],parameters:{layout:`fullscreen`},render:(e,{globals:t})=>(0,v.jsx)(i,{...e,provider:{...e.provider,locale:t.locale}}),args:{provider:{tenantRef:`mock-tenant`,pli:`mock-pli`,currency:`USD`,companyName:`Mock Store`,searchProducts:f,searchContacts:d}}},b={args:{apiClient:h(),provider:{tenantRef:`mock-tenant`,pli:`mock-pli`,currency:`USD`,companyName:`Mock Store`,searchProducts:f,searchContacts:d,openSale:()=>void 0}}},x={args:{apiClient:m()}},S={args:{apiClient:m()},render:(e,{globals:t})=>(0,v.jsx)(g,{rowId:`q-proposed-1`,...e,provider:{...e.provider,locale:t.locale}})},C={args:{apiClient:s(`searchQuotes`,`Failed to load quotes (500)`)}},w={args:{apiClient:o()}},T={args:{apiClient:s(`createQuote`,`Server unavailable while creating draft`)}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    apiClient: saleEnabledClient(),
    provider: {
      tenantRef: 'mock-tenant',
      pli: 'mock-pli',
      currency: 'USD',
      companyName: 'Mock Store',
      searchProducts: mockSearchProducts,
      searchContacts: mockSearchContacts,
      openSale: () => undefined
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    apiClient: defaultClient()
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    apiClient: defaultClient()
  },
  render: (args, {
    globals
  }) => <AutoActivate rowId="q-proposed-1" {...args} provider={{
    ...args.provider,
    locale: globals.locale as string
  }} />
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    apiClient: rejectingClient('searchQuotes', 'Failed to load quotes (500)')
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    apiClient: pendingSearchClient()
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    apiClient: rejectingClient('createQuote', 'Server unavailable while creating draft')
  }
}`,...T.parameters?.docs?.source}}},E=[`Default`,`WithExistingQuotes`,`StartingOnQuoteView`,`WithError`,`SlowLoading`,`CreateError`]}))();export{T as CreateError,b as Default,w as SlowLoading,S as StartingOnQuoteView,C as WithError,x as WithExistingQuotes,E as __namedExportsOrder,y as default};