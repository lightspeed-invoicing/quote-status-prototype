import{a as e,n as t}from"./chunk-DnJy8xQt.js";import{t as n}from"./react-DcPxkuoG.js";import{t as r}from"./jsx-runtime-D61dOsBL.js";import{i,n as a,r as o,t as s}from"./QuoteFilterTabs-BSCjAd6K.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x;t((()=>{c=e(n(),1),a(),i(),l=r(),u={title:`Primitives/QuoteFilterTabs`,component:s,tags:[`autodocs`],argTypes:{activeTab:{control:`select`,options:o}}},d=(e,t)=>({args:{activeTab:e,onTabChange:()=>{},counts:t}}),f=d(`all`),p=d(`draft`),m=d(`revising`,{revising:1}),h=d(`proposed`),g=d(`change_requested`,{change_requested:2}),_=d(`accepted`),v=d(`lost`),y=d(`change_requested`,{change_requested:0}),b={render:()=>(0,l.jsx)(()=>{let[e,t]=(0,c.useState)(`all`);return(0,l.jsx)(s,{activeTab:e,onTabChange:t,counts:{change_requested:3,revising:1}})},{})},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`withActive('all')`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`withActive('draft')`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`withActive('revising', {
  revising: 1
})`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`withActive('proposed')`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`withActive('change_requested', {
  change_requested: 2
})`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`withActive('accepted')`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`withActive('lost')`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`withActive('change_requested', {
  change_requested: 0
})`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => {
    const Wrapper = () => {
      const [tab, setTab] = useState<FilterTab>('all');
      return <QuoteFilterTabs activeTab={tab} onTabChange={setTab} counts={{
        change_requested: 3,
        revising: 1
      }} />;
    };
    return <Wrapper />;
  }
}`,...b.parameters?.docs?.source},description:{story:`Interactive story — click tabs and watch the active state update.`,...b.parameters?.docs?.description}}},x=[`ActiveAll`,`ActiveDraft`,`ActiveRevising`,`ActiveProposed`,`ActiveChangeRequested`,`ActiveAccepted`,`ActiveLost`,`SelectedEmptyTab`,`Interactive`]}))();export{_ as ActiveAccepted,f as ActiveAll,g as ActiveChangeRequested,p as ActiveDraft,v as ActiveLost,h as ActiveProposed,m as ActiveRevising,b as Interactive,y as SelectedEmptyTab,x as __namedExportsOrder,u as default};