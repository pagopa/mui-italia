import{j as a,B as b,i as $}from"./iframe-DIHOV0GC.js";import{B as L}from"./Banner-XHlUwd3M.js";import"./preload-helper-PPVm8Dsz.js";import"./Illustration-Bv4sPctK.js";import"./styled-DW0FEVlA.js";import"./SvgIcon-CPqGf4BP.js";import"./DefaultPropsProvider-q0GwYWai.js";import"./EmojiObjectsOutlined-BsI1r5Zg.js";import"./createSvgIcon-DKhjW1Lo.js";import"./ButtonNaked-CjfTWSzP.js";import"./Button-B9MLrfbZ.js";import"./ButtonBase-75B4wEw4.js";import"./TransitionGroupContext-s7j4oZgl.js";import"./useForkRef-BjvSjovb.js";import"./Typography-CMgltH5G.js";import"./IconButton-BHabzPI1.js";import"./Close-Bo8hcvXY.js";import"./Chip-DaO18zcg.js";import"./Stack-qNBwrQdT.js";import"./createStack-DAFPtWmL.js";import"./useThemeProps-KM0Wtv9h.js";import"./useTheme-oGtc6zOk.js";const A=900,o="Titolo del banner",r="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",N="Vai all'iniziativa",e="Looooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooong",X={title:"Components/Banner",component:L,args:{enableClose:!0,enableCta:!0,titleComponent:"default"},parameters:{chromatic:{viewports:$.filter(t=>t<=A)}},decorators:[t=>a.jsx(b,{sx:{p:2,pb:4,boxSizing:"border-box",width:"100%"},children:a.jsx(b,{sx:{maxWidth:"100%",mx:"auto"},children:a.jsx(t,{})})})],argTypes:{color:{control:{type:"radio"},options:["white","info"]},variant:{control:{type:"radio"},options:["primary","secondary","tertiary"]},title:{control:{type:"text"}},slotProps:{table:{disable:!0}},titleComponent:{name:"Title tag",description:"Sets the HTML element for the title.",options:["default","p","span","h1","h2","h3","h4","h5","h6"],control:{type:"select",labels:{default:"Default"}},table:{type:{summary:"p | span | h1 | h2 | h3 | h4 | h5 | h6"},defaultValue:{summary:"p"}}},message:{control:{type:"text"}},badge:{control:{type:"text"}},enableClose:{control:{type:"boolean"}},enableCta:{control:{type:"boolean"}},icon:{control:{disable:!0}},illustration:{control:{disable:!0}},onClose:{table:{disable:!0}},cta:{table:{disable:!0}}},render:t=>{const{enableClose:h,enableCta:T,cta:U,titleComponent:u,slotProps:y,...S}=t,O=u&&u!=="default"?{...y,title:{...y?.title,component:u}}:y,v=U??(T?{label:N,onClick:()=>{}}:void 0);return a.jsx(L,{...S,slotProps:O,onClose:h?()=>{}:void 0,cta:v})}},n={args:{color:"white",variant:"primary",title:o,message:r,badge:"Novità",closeAriaLabel:"Chiudi il banner","data-testid":"banner-container"}},s={args:{color:"white",variant:"secondary",title:o,message:r}},i={args:{color:"white",variant:"tertiary",title:o,message:r}},l={args:{color:"info",variant:"primary",title:o,message:r,badge:"Novità"}},c={args:{color:"white",variant:"primary",title:o,message:r,badge:"Novità",cta:{label:N,href:"https://test.com",target:"_self"}}},m={args:{color:"white",variant:"secondary",title:o,message:r,cta:{label:N,href:"https://test.com",target:"_blank"}}},p={args:{color:"white",variant:"tertiary",title:o,message:r,cta:{label:N,href:"https://test.com",target:"_blank"}}},d={args:{color:"white",variant:"primary",title:`Very long title ${e}`,message:`${e}${e}${e}`,badge:`Novità-${e}`}},g={args:{color:"white",variant:"secondary",title:`Very long title ${e} ${e}`,message:`${e}${e}${e}`}},_={args:{color:"white",variant:"tertiary",title:`Very long title ${e}`,message:`${e}${e}${e}`}},E={args:{color:"info",variant:"primary",title:`Very long title: ${e}`,message:`${e}${e}${e}`,badge:`Novità-${e}`}},Y=["Default","Secondary","Tertiary","BackgroundInfo","Primary_LinkCta_Self","Secondary_LinkCta_Blank","Tertiary_LinkCta_Blank","Stress_Primary_Unbroken","Stress_Secondary_Unbroken","Stress_Tertiary_Unbroken","Stress_Primary_InfoBg_Unbroken"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    color: 'white',
    variant: 'primary',
    title: DEFAULT_TITLE,
    message: DEFAULT_MESSAGE,
    badge: 'Novità',
    closeAriaLabel: 'Chiudi il banner',
    'data-testid': 'banner-container'
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    color: 'white',
    variant: 'secondary',
    title: DEFAULT_TITLE,
    message: DEFAULT_MESSAGE
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    color: 'white',
    variant: 'tertiary',
    title: DEFAULT_TITLE,
    message: DEFAULT_MESSAGE
  }
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    color: 'info',
    variant: 'primary',
    title: DEFAULT_TITLE,
    message: DEFAULT_MESSAGE,
    badge: 'Novità'
  }
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    color: 'white',
    variant: 'primary',
    title: DEFAULT_TITLE,
    message: DEFAULT_MESSAGE,
    badge: 'Novità',
    cta: {
      label: DEFAULT_CTA,
      href: 'https://test.com',
      target: '_self'
    }
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    color: 'white',
    variant: 'secondary',
    title: DEFAULT_TITLE,
    message: DEFAULT_MESSAGE,
    cta: {
      label: DEFAULT_CTA,
      href: 'https://test.com',
      target: '_blank'
    }
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    color: 'white',
    variant: 'tertiary',
    title: DEFAULT_TITLE,
    message: DEFAULT_MESSAGE,
    cta: {
      label: DEFAULT_CTA,
      href: 'https://test.com',
      target: '_blank'
    }
  }
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{\n  args: {\n    color: 'white',\n    variant: 'primary',\n    title: `Very long title ${LONG_UNBROKEN}`,\n    message: `${LONG_UNBROKEN}${LONG_UNBROKEN}${LONG_UNBROKEN}`,\n    badge: `Novità-${LONG_UNBROKEN}`\n  }\n}",...d.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:"{\n  args: {\n    color: 'white',\n    variant: 'secondary',\n    title: `Very long title ${LONG_UNBROKEN} ${LONG_UNBROKEN}`,\n    message: `${LONG_UNBROKEN}${LONG_UNBROKEN}${LONG_UNBROKEN}`\n  }\n}",...g.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:"{\n  args: {\n    color: 'white',\n    variant: 'tertiary',\n    title: `Very long title ${LONG_UNBROKEN}`,\n    message: `${LONG_UNBROKEN}${LONG_UNBROKEN}${LONG_UNBROKEN}`\n  }\n}",..._.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:"{\n  args: {\n    color: 'info',\n    variant: 'primary',\n    title: `Very long title: ${LONG_UNBROKEN}`,\n    message: `${LONG_UNBROKEN}${LONG_UNBROKEN}${LONG_UNBROKEN}`,\n    badge: `Novità-${LONG_UNBROKEN}`\n  }\n}",...E.parameters?.docs?.source}}};export{l as BackgroundInfo,n as Default,c as Primary_LinkCta_Self,s as Secondary,m as Secondary_LinkCta_Blank,E as Stress_Primary_InfoBg_Unbroken,d as Stress_Primary_Unbroken,g as Stress_Secondary_Unbroken,_ as Stress_Tertiary_Unbroken,i as Tertiary,p as Tertiary_LinkCta_Blank,Y as __namedExportsOrder,X as default};
