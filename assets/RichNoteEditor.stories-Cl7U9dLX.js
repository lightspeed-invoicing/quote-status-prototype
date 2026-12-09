import{a as e,n as t}from"./chunk-DnJy8xQt.js";import{t as n}from"./react-DcPxkuoG.js";import{t as r}from"./jsx-runtime-D61dOsBL.js";import{f as i,h as a,n as o,t as s}from"./RichNoteEditor-CDXlBx4O.js";function c({initialValue:e}){let[t,n]=(0,u.useState)(e),[r,i]=(0,u.useState)(e);return(0,d.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,d.jsx)(s,{value:t,testId:`quote-header-note-textarea`,ariaLabel:`Header note`,placeholder:`Add a header note`,toolbarLabel:`Header note formatting`,onChange:n,onBlur:()=>i(t)}),(0,d.jsx)(`pre`,{className:`typography-body-xs`,children:JSON.stringify(r,null,2)})]})}function l(e){return y.repeat(Math.ceil(e/191)).slice(0,e)}var u,d,f,p,m,h,g,_,v,y,b,x,S,C;t((()=>{u=e(n(),1),o(),i(),d=r(),{userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Composites/RichNoteEditor`,component:c,decorators:[e=>(0,d.jsx)(`div`,{style:{maxWidth:640,paddingTop:64},children:(0,d.jsx)(e,{})})]},h={args:{initialValue:a(``)}},g={args:{initialValue:a(`Payment terms: *Net 30*
Deposit due on _acceptance_ ~today~`)}},_={args:{initialValue:a(`Payment terms: Net 30`)},play:async({canvasElement:e})=>{await f.click(await p(e).findByRole(`textbox`,{name:`Header note`}))}},v={args:{initialValue:a(`Payment is due within 30 days of the invoice date. Please include the quote number with your payment so we can match it to your account.

A deposit is required before work begins. Any changes to the agreed scope may affect the final price and delivery date.

Contact us if you have any questions about these terms or need to discuss another payment arrangement.`)}},y=`Payment is due within 30 days of the invoice date. A deposit is required before work begins. Prices are valid until the quote expires. Changes to the agreed scope may affect the final price. `,b={args:{initialValue:a(l(1990))}},x={args:{initialValue:a(l(2100))}},S={args:{initialValue:{type:`doc`,version:1,attrs:{align:`center`},content:[{type:`paragraph`,attrs:{size:`title`},content:[{type:`text`,text:`Payment terms`}]},{type:`paragraph`,attrs:{size:`normal`},content:[{type:`text`,text:`Net 30`,marks:[`bold`]},{type:`text`,text:`, `},{type:`text`,text:`deposit`,marks:[`italic`,`underline`]},{type:`text`,text:` due on acceptance`}]},{type:`paragraph`,attrs:{size:`small`},content:[{type:`text`,text:`Prices valid for 14 days`,marks:[`strike`]}]}]}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    initialValue: richNoteFromPlainText('')
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    initialValue: richNoteFromPlainText('Payment terms: *Net 30*\\nDeposit due on _acceptance_ ~today~')
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    initialValue: richNoteFromPlainText('Payment terms: Net 30')
  },
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(await within(canvasElement).findByRole('textbox', {
      name: 'Header note'
    }));
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    initialValue: richNoteFromPlainText('Payment is due within 30 days of the invoice date. Please include the quote number with your payment so we can match it to your account.\\n\\n' + 'A deposit is required before work begins. Any changes to the agreed scope may affect the final price and delivery date.\\n\\n' + 'Contact us if you have any questions about these terms or need to discuss another payment arrangement.')
  }
}`,...v.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    initialValue: richNoteFromPlainText(termsOfLength(1990))
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    initialValue: richNoteFromPlainText(termsOfLength(2100))
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    initialValue: {
      type: 'doc',
      version: 1,
      attrs: {
        align: 'center'
      },
      content: [{
        type: 'paragraph',
        attrs: {
          size: 'title'
        },
        content: [{
          type: 'text',
          text: 'Payment terms'
        }]
      }, {
        type: 'paragraph',
        attrs: {
          size: 'normal'
        },
        content: [{
          type: 'text',
          text: 'Net 30',
          marks: ['bold']
        }, {
          type: 'text',
          text: ', '
        }, {
          type: 'text',
          text: 'deposit',
          marks: ['italic', 'underline']
        }, {
          type: 'text',
          text: ' due on acceptance'
        }]
      }, {
        type: 'paragraph',
        attrs: {
          size: 'small'
        },
        content: [{
          type: 'text',
          text: 'Prices valid for 14 days',
          marks: ['strike']
        }]
      }]
    }
  }
}`,...S.parameters?.docs?.source}}},C=[`Blank`,`PlainNote`,`ToolbarVisible`,`LongNote`,`NearCharacterLimit`,`OverCharacterLimit`,`FormattedNote`]}))();export{h as Blank,S as FormattedNote,v as LongNote,b as NearCharacterLimit,x as OverCharacterLimit,g as PlainNote,_ as ToolbarVisible,C as __namedExportsOrder,m as default};