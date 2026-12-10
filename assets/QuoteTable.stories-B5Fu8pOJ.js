import{a as e,n as t}from"./chunk-DnJy8xQt.js";import{t as n}from"./react-DcPxkuoG.js";import{t as r}from"./jsx-runtime-D61dOsBL.js";import{A as i,B as a,M as o,O as s,a as c,j as l,k as u,z as d}from"./ActivityFeed-CWieFThx.js";import{a as f,o as p}from"./play-helpers-BuLkPWcm.js";import{a as m,o as h,s as g}from"./ListingView.stories.common-BVjS_4J2.js";function _(e,t,n){let r=j[t],i=n===`asc`?1:-1;return[...e].sort((e,t)=>{let n=e[r],a=t[r];return n==null&&a==null?0:n==null?1:a==null?-1:typeof n==`number`&&typeof a==`number`?(n-a)*i:String(n).localeCompare(String(a))*i})}function v({quotes:e,onRowClick:t}){let[n,r]=(0,b.useState)(`last_event_at`),[i,a]=(0,b.useState)(`desc`);return(0,x.jsx)(d,{quotes:_(e,n,i),onRowClick:t,sortBy:n,sortDir:i,onSort:(e,t)=>{r(e),a(t)}})}function y(){let{actions:e,dialog:t}=c({apiClient:P,openSale:p(`open sale`)});return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(d,{quotes:m.slice(0,3),onRowClick:p(`row clicked`),renderRowActions:t=>(0,x.jsx)(u,{quoteId:t.id,quoteNumber:t.quoteNumber,status:t.status,context:`listing`,isConvertToSaleQuickActionFeatureEnabled:!0,testIdPrefix:`quote-table-row-${t.id}`,triggerSize:`small`,actions:e})}),(0,x.jsx)(l,{dialog:t})]})}var b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;t((()=>{b=e(n(),1),a(),s(),i(),o(),f(),h(),x=r(),S={title:`Composites/QuoteTable`,component:d,tags:[`autodocs`],args:{onRowClick:p(`row clicked`)}},C=m[1]??m[0],w={args:{quotes:[]}},T={args:{quotes:[C],employeeNames:{"user-1":`Ada Lovelace`}}},E={args:{quotes:[{...C,employeeId:void 0}]}},D={args:{quotes:m}},O={args:{quotes:[{...C,id:`q1`,quoteNumber:`QUO-00100`,status:`proposed`,validUntil:new Date(Date.now()-36e5).toISOString()}]}},k={args:{quotes:[{...C,id:`q1`,quoteNumber:`QUO-00200`,customerName:void 0,customerEmail:void 0}]}},A={args:{quotes:[],emptyState:(0,x.jsx)(`p`,{children:`No quotes match your filters. Try adjusting the search.`})}},j={number:`quoteNumber`,customer:`customerName`,status:`status`,last_event_at:`updatedAt`,total:`total`,created_at:`createdAt`},M={render:()=>(0,x.jsx)(v,{quotes:m,onRowClick:p(`row clicked`)})},N={render:()=>(0,x.jsx)(y,{})},P=g(),w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    quotes: []
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    quotes: [baseRow],
    employeeNames: {
      'user-1': 'Ada Lovelace'
    }
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    quotes: [{
      ...baseRow,
      employeeId: undefined
    }]
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    quotes: TABLE_ROW_FIXTURES
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    quotes: [{
      ...baseRow,
      id: 'q1',
      quoteNumber: 'QUO-00100',
      status: 'proposed',
      validUntil: new Date(Date.now() - 3_600_000).toISOString()
    }]
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    quotes: [{
      ...baseRow,
      id: 'q1',
      quoteNumber: 'QUO-00200',
      customerName: undefined,
      customerEmail: undefined
    }]
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    quotes: [],
    emptyState: <p>No quotes match your filters. Try adjusting the search.</p>
  }
}`,...A.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => <SortableQuoteTable quotes={TABLE_ROW_FIXTURES} onRowClick={logAction('row clicked')} />
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => <QuoteTableWithQuickActions />
}`,...N.parameters?.docs?.source}}},F=[`Empty`,`SingleRow`,`RowWithoutEmployee`,`MultipleRows`,`RowWithExpiredFlag`,`RowWithoutCustomer`,`EmptyWithCustomState`,`WithSort`,`WithActions`]}))();export{w as Empty,A as EmptyWithCustomState,D as MultipleRows,O as RowWithExpiredFlag,k as RowWithoutCustomer,E as RowWithoutEmployee,T as SingleRow,N as WithActions,M as WithSort,F as __namedExportsOrder,S as default};