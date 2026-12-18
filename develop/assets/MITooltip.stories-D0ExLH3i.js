import{r as d,j as t,B as r}from"./iframe-CeLBc0dz.js";import{M as i}from"./MITooltip-DQH_jHjr.js";import{B as m}from"./Button-3fJH-hpF.js";import"./preload-helper-PPVm8Dsz.js";import"./ClickAwayListener-D4PYWxv7.js";import"./useForkRef-X3VYGZ_7.js";import"./getReactElementRef-DxMP1eWb.js";import"./TransitionGroupContext-CExS26Lz.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-Bevw_Lo_.js";import"./DefaultPropsProvider-D0IZ1265.js";import"./Grow-DcOi3LV6.js";import"./useTheme-CaOESCDr.js";import"./styled-B_jG8kcf.js";import"./utils-BoZLusqV.js";import"./index-rWhz5kQQ.js";import"./index-TZKews21.js";import"./useControlled-BoogJSaS.js";import"./resolveComponentProps-C8Pnp7Hf.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-DXHdpjYa.js";import"./Portal-BocVxqeS.js";import"./useSlotProps-C_TfYdKB.js";import"./ButtonBase-l2IHp_OA.js";const O={title:"Components/MITooltip",component:i,args:{title:"This is a test",children:t.jsx(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:"Hover on this text to see the tooltip appears"})},argTypes:{title:{control:"text"},children:{table:{disable:!0}}}},x=s=>t.jsx(i,{...s}),o=x.bind({}),e={render:function(a){const[p,l]=d.useState(!1);return t.jsxs(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:[t.jsx(i,{...a,disabled:p,children:t.jsx(r,{children:"Hover on this text to see the tooltip appears."})}),t.jsx(m,{sx:{mt:"10px"},variant:"contained",onClick:()=>l(n=>!n),size:"small",children:p?"Enable tooltip":"Disable tooltip"})]})}},q=["DefaultTooltip","DisableTooltp"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"args => <MITooltip {...args} />",...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: function RenderWithState(args) {
    const [disabled, setDisable] = useState(false);
    return <Box p="8px" border="1px solid blue" borderRadius="4px" width="300px">
        <MITooltip {...args} disabled={disabled}>
          <Box>Hover on this text to see the tooltip appears.</Box>
        </MITooltip>
        <Button sx={{
        mt: '10px'
      }} variant="contained" onClick={() => setDisable(prev => !prev)} size="small">
          {disabled ? 'Enable tooltip' : 'Disable tooltip'}
        </Button>
      </Box>;
  }
}`,...e.parameters?.docs?.source}}};export{o as DefaultTooltip,e as DisableTooltp,q as __namedExportsOrder,O as default};
