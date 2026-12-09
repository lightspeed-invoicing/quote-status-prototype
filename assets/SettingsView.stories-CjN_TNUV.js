import{n as e}from"./chunk-DnJy8xQt.js";import{c as t,l as n}from"./ActivityFeed-ChzpMjV-.js";var r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x;e((()=>{n(),r=(e,t,n)=>`data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${t}" viewBox="0 0 ${e} ${t}">${n}</svg>`)}`,i=1600,a=500,o=600,s=400,c=r(i,a,`<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#1e293b"/><stop offset="1" stop-color="#64748b"/></linearGradient></defs><rect width="${i}" height="${a}" fill="url(#g)"/><circle cx="420" cy="250" r="140" fill="#94a3b8"/>`),l=r(o,s,`<rect width="${o}" height="${s}" fill="#fff"/><rect width="150" height="${s}" fill="#2563eb"/><rect x="450" width="150" height="${s}" fill="#2563eb"/><circle cx="300" cy="200" r="140" fill="#e11d48"/>`),u={crop_x:0,crop_y:0,crop_width:100,crop_height:100},d=(e,t,n=u)=>({url:e,size:t,...n}),f=e=>()=>Promise.resolve(e),p={title:`Pages/SettingsView`,component:t,parameters:{layout:`fullscreen`},args:{isAdmin:!0,onBack:()=>void 0,onGoToGeneralSetup:()=>void 0,onOpenUserRoles:()=>void 0}},m={args:{getBranding:f({logo:d(l,`large`),banner:d(c,`large`)})}},h={args:{getBranding:f({logo:d(l,`large`),banner:d(c,`small`)})}},g={args:{getBranding:f({logo:d(l,`large`,{crop_x:25,crop_y:0,crop_width:50,crop_height:100})})}},_={args:{getBranding:f({logo:d(l,`medium`)})}},v={args:{getBranding:f({banner:d(c,`medium`)})}},y={args:{getBranding:f(void 0)}},b={args:{isAdmin:!1}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    getBranding: withBranding({
      logo: asset(LOGO_URL, 'large'),
      banner: asset(BANNER_URL, 'large')
    })
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    getBranding: withBranding({
      logo: asset(LOGO_URL, 'large'),
      banner: asset(BANNER_URL, 'small')
    })
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    getBranding: withBranding({
      logo: asset(LOGO_URL, 'large', {
        crop_x: 25,
        crop_y: 0,
        crop_width: 50,
        crop_height: 100
      })
    })
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    getBranding: withBranding({
      logo: asset(LOGO_URL, 'medium')
    })
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    getBranding: withBranding({
      banner: asset(BANNER_URL, 'medium')
    })
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    getBranding: withBranding(undefined)
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    isAdmin: false
  }
}`,...b.parameters?.docs?.source}}},x=[`LogoAndBanner`,`SmallBannerLargeLogo`,`CroppedLogo`,`LogoOnly`,`BannerOnly`,`NoBranding`,`NonAdmin`]}))();export{v as BannerOnly,g as CroppedLogo,m as LogoAndBanner,_ as LogoOnly,y as NoBranding,b as NonAdmin,h as SmallBannerLargeLogo,x as __namedExportsOrder,p as default};