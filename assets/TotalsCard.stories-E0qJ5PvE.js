import{a as e,n as t}from"./chunk-DnJy8xQt.js";import{t as n}from"./react-DcPxkuoG.js";import{t as r}from"./jsx-runtime-D61dOsBL.js";import{Q as i,X as a,h as o,m as s}from"./ActivityFeed-DFZdMsMD.js";function c({initialDiscount:e,subtotal:t,total:n,currency:r,status:i,taxTotal:o=50}){let[c,d]=(0,l.useState)(e);return(0,u.jsx)(s,{displayState:{subtotal:t,total:n,taxTotal:o,currency:r,status:i,validUntil:void 0,deposit:void 0,discount:c,acceptedPayment:void 0},isReadOnly:i!==`draft`&&i!==`revising`,onDiscountApply:(e,n,r)=>{d({type:e,percentage:n,fixedAmount:r,calculatedAmount:a(t,n,r)})},onDiscountClear:()=>{d(void 0)},discountMutationError:null})}var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D;t((()=>{l=e(n(),1),i(),o(),u=r(),d={title:`Composites/TotalsCard`,component:s,tags:[`autodocs`],args:{isReadOnly:!1}},f={subtotal:250,total:275,taxTotal:25,currency:`USD`,status:`draft`,deposit:void 0,discount:void 0,acceptedPayment:void 0,validUntil:void 0},p={args:{displayState:{...f}}},m={args:{displayState:{...f,deposit:{type:`percentage`,amount:25}}}},h={args:{displayState:{...f,deposit:{type:`fixed`,amount:100}}}},g={args:{displayState:{...f,subtotal:0,total:0,taxTotal:0}}},_={args:{isReadOnly:!0,displayState:{...f,subtotal:150,total:172.5,taxTotal:22.5,currency:`CAD`,status:`accepted`,acceptedPayment:{paidAmount:20,currency:`CAD`,paidAt:`2024-10-09T12:00:00Z`,cardBrand:`Visa`,cardLast4:`4242`}},taxLabel:`QST (15%)`}},v={args:{isReadOnly:!0,displayState:{...f,subtotal:150,total:172.5,taxTotal:22.5,currency:`CAD`,status:`accepted`,acceptedPayment:{paidAmount:20,currency:`CAD`,paidAt:`2024-10-09T12:00:00Z`}},taxLabel:`QST (15%)`}},y={args:{displayState:{...f,subtotal:500,taxTotal:50,total:550,discount:{type:`percentage`,percentage:10,calculatedAmount:50}}}},b={args:{displayState:{...f,subtotal:500,taxTotal:50,total:480,discount:{type:`fixed`,fixedAmount:70,calculatedAmount:70}}}},x={args:{isReadOnly:!0,displayState:{...f,subtotal:500,taxTotal:50,total:550,status:`accepted`,discount:{type:`percentage`,percentage:10,calculatedAmount:50}}}},S={args:{isReadOnly:!0,displayState:{...f,subtotal:500,taxTotal:50,total:550,status:`proposed`,discount:{type:`percentage`,percentage:10,calculatedAmount:50}}}},C={render:()=>(0,u.jsx)(c,{subtotal:500,total:550,taxTotal:50,currency:`USD`,status:`draft`,initialDiscount:void 0})},w={args:{displayState:{...f,subtotal:100,total:120,taxTotal:20,currency:`CAD`,taxes:[{rate:.15,amount:15,display:`GST`},{rate:.05,amount:5,display:`PST`}]}}},T={args:{displayState:{...f,subtotal:200,total:230,taxTotal:30,taxes:[{rate:.1,amount:20},{rate:.05,amount:10}]}}},E={args:{displayState:{...f,taxes:[]},taxLabel:`Sales Tax`}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    displayState: {
      ...baseDisplayState
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    displayState: {
      ...baseDisplayState,
      deposit: {
        type: 'percentage',
        amount: 25
      }
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    displayState: {
      ...baseDisplayState,
      deposit: {
        type: 'fixed',
        amount: 100
      }
    }
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    displayState: {
      ...baseDisplayState,
      subtotal: 0,
      total: 0,
      taxTotal: 0
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    isReadOnly: true,
    displayState: {
      ...baseDisplayState,
      subtotal: 150,
      total: 172.5,
      taxTotal: 22.5,
      currency: 'CAD',
      status: 'accepted',
      acceptedPayment: {
        paidAmount: 20,
        currency: 'CAD',
        paidAt: '2024-10-09T12:00:00Z',
        cardBrand: 'Visa',
        cardLast4: '4242'
      }
    },
    taxLabel: 'QST (15%)'
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    isReadOnly: true,
    displayState: {
      ...baseDisplayState,
      subtotal: 150,
      total: 172.5,
      taxTotal: 22.5,
      currency: 'CAD',
      status: 'accepted',
      acceptedPayment: {
        paidAmount: 20,
        currency: 'CAD',
        paidAt: '2024-10-09T12:00:00Z'
      }
    },
    taxLabel: 'QST (15%)'
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    displayState: {
      ...baseDisplayState,
      subtotal: 500,
      taxTotal: 50,
      total: 550,
      discount: {
        type: 'percentage',
        percentage: 10,
        calculatedAmount: 50
      }
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    displayState: {
      ...baseDisplayState,
      subtotal: 500,
      taxTotal: 50,
      total: 480,
      discount: {
        type: 'fixed',
        fixedAmount: 70,
        calculatedAmount: 70
      }
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    isReadOnly: true,
    displayState: {
      ...baseDisplayState,
      subtotal: 500,
      taxTotal: 50,
      total: 550,
      status: 'accepted',
      discount: {
        type: 'percentage',
        percentage: 10,
        calculatedAmount: 50
      }
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    isReadOnly: true,
    displayState: {
      ...baseDisplayState,
      subtotal: 500,
      taxTotal: 50,
      total: 550,
      status: 'proposed',
      discount: {
        type: 'percentage',
        percentage: 10,
        calculatedAmount: 50
      }
    }
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveDiscount subtotal={500} total={550} taxTotal={50} currency="USD" status="draft" initialDiscount={undefined} />
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    displayState: {
      ...baseDisplayState,
      subtotal: 100,
      total: 120,
      taxTotal: 20,
      currency: 'CAD',
      taxes: [{
        rate: 0.15,
        amount: 15,
        display: 'GST'
      }, {
        rate: 0.05,
        amount: 5,
        display: 'PST'
      }]
    }
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    displayState: {
      ...baseDisplayState,
      subtotal: 200,
      total: 230,
      taxTotal: 30,
      taxes: [{
        rate: 0.1,
        amount: 20
      }, {
        rate: 0.05,
        amount: 10
      }]
    }
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    displayState: {
      ...baseDisplayState,
      taxes: []
    },
    taxLabel: 'Sales Tax'
  }
}`,...E.parameters?.docs?.source}}},D=[`NoDeposit`,`PercentageDeposit`,`FixedDeposit`,`ZeroLineItems`,`AcceptedWithCard`,`AcceptedNoCard`,`WithPercentageDiscount`,`WithFixedDiscount`,`DiscountDisabledOnAccepted`,`DiscountDisabledOnProposed`,`InteractiveDiscountTest`,`MultipleTaxes`,`MultipleTaxesNoLabels`,`EmptyTaxesFallsBackToTaxTotal`]}))();export{v as AcceptedNoCard,_ as AcceptedWithCard,x as DiscountDisabledOnAccepted,S as DiscountDisabledOnProposed,E as EmptyTaxesFallsBackToTaxTotal,h as FixedDeposit,C as InteractiveDiscountTest,w as MultipleTaxes,T as MultipleTaxesNoLabels,p as NoDeposit,m as PercentageDeposit,b as WithFixedDiscount,y as WithPercentageDiscount,g as ZeroLineItems,D as __namedExportsOrder,d as default};