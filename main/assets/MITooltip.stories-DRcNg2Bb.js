import{r as d,j as t,B as r}from"./iframe-C9QLQE5L.js";import{M as i}from"./MITooltip-D0DCsrxj.js";import{B as m}from"./Button-BjGXcj8j.js";import"./preload-helper-PPVm8Dsz.js";import"./ClickAwayListener-C0gPMY3w.js";import"./useForkRef-BIilCzBb.js";import"./getReactElementRef-0m-Gm3O0.js";import"./TransitionGroupContext-BJh_5PW_.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-Ck-AkFC3.js";import"./DefaultPropsProvider-A8ogrnBQ.js";import"./Grow-7_evM6E5.js";import"./useTheme-Cgdm1u5n.js";import"./styled-BWdhoFOS.js";import"./utils-CQsO3Zg1.js";import"./index--0ENwKNM.js";import"./index-D2Gu7Viy.js";import"./useControlled-COL8yX-K.js";import"./resolveComponentProps-DsHmSIGP.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-DtYQHvin.js";import"./Portal-McXH_gHs.js";import"./useSlotProps-DUDHkKCb.js";import"./ButtonBase-NZAEZ7LL.js";const O={title:"Components/MITooltip",component:i,args:{title:"This is a test",children:t.jsx(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:"Hover on this text to see the tooltip appears"})},argTypes:{title:{control:"text"},children:{table:{disable:!0}}}},x=s=>t.jsx(i,{...s}),o=x.bind({}),e={render:function(a){const[p,l]=d.useState(!1);return t.jsxs(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:[t.jsx(i,{...a,disabled:p,children:t.jsx(r,{children:"Hover on this text to see the tooltip appears."})}),t.jsx(m,{sx:{mt:"10px"},variant:"contained",onClick:()=>l(n=>!n),size:"small",children:p?"Enable tooltip":"Disable tooltip"})]})}},q=["DefaultTooltip","DisableTooltp"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"args => <MITooltip {...args} />",...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
