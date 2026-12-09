import{r as d,j as t,B as r}from"./iframe-BREf07pz.js";import{M as i}from"./MITooltip-CSqohgyG.js";import{B as m}from"./Button-CuJo2TTm.js";import"./preload-helper-PPVm8Dsz.js";import"./ClickAwayListener-DCQG4Lla.js";import"./useForkRef-B_dpxx_m.js";import"./getReactElementRef-U0aIA1n4.js";import"./TransitionGroupContext-BW8753zm.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-CyCd3I-h.js";import"./DefaultPropsProvider-DL85ws2r.js";import"./Grow-g9xJaVR7.js";import"./useTheme-BODp77i7.js";import"./styled-BJT9i4lO.js";import"./utils-DDXo3WAg.js";import"./index-DYptoobN.js";import"./index-DxJoronK.js";import"./useControlled-CZizp924.js";import"./resolveComponentProps-BaBaifk8.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-DoH1oWa6.js";import"./Portal-CA7KrbmT.js";import"./useSlotProps-B0MCQr5s.js";import"./ButtonBase-DQS_DJDX.js";const O={title:"Components/MITooltip",component:i,args:{title:"This is a test",children:t.jsx(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:"Hover on this text to see the tooltip appears"})},argTypes:{title:{control:"text"},children:{table:{disable:!0}}}},x=s=>t.jsx(i,{...s}),o=x.bind({}),e={render:function(a){const[p,l]=d.useState(!1);return t.jsxs(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:[t.jsx(i,{...a,disabled:p,children:t.jsx(r,{children:"Hover on this text to see the tooltip appears."})}),t.jsx(m,{sx:{mt:"10px"},variant:"contained",onClick:()=>l(n=>!n),size:"small",children:p?"Enable tooltip":"Disable tooltip"})]})}},q=["DefaultTooltip","DisableTooltp"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"args => <MITooltip {...args} />",...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
