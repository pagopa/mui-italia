import{r as d,j as t,B as r}from"./iframe-18mgCAb3.js";import{M as i}from"./MITooltip-nPghA8Ow.js";import{B as m}from"./Button-DVEzB4aR.js";import"./preload-helper-PPVm8Dsz.js";import"./ClickAwayListener-rvOWWL53.js";import"./useForkRef-CR2utiFE.js";import"./getReactElementRef-C0GHrBW4.js";import"./TransitionGroupContext-8W-v9GuN.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-CfUxNk6G.js";import"./DefaultPropsProvider-itoBdKzZ.js";import"./Grow-BdTczqDc.js";import"./useTheme-Daa5grhA.js";import"./styled-LkaxCA4K.js";import"./utils-D0rlmCnL.js";import"./index-CIxvp5jk.js";import"./index-DD6bBjzj.js";import"./useControlled-ykT-St1w.js";import"./resolveComponentProps--uUJnIYM.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-8ssjvBa9.js";import"./Portal-C244yIku.js";import"./useSlotProps-B8n-jBvI.js";import"./ButtonBase-bJTeJ2M1.js";const O={title:"Components/MITooltip",component:i,args:{title:"This is a test",children:t.jsx(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:"Hover on this text to see the tooltip appears"})},argTypes:{title:{control:"text"},children:{table:{disable:!0}}}},x=s=>t.jsx(i,{...s}),o=x.bind({}),e={render:function(a){const[p,l]=d.useState(!1);return t.jsxs(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:[t.jsx(i,{...a,disabled:p,children:t.jsx(r,{children:"Hover on this text to see the tooltip appears."})}),t.jsx(m,{sx:{mt:"10px"},variant:"contained",onClick:()=>l(n=>!n),size:"small",children:p?"Enable tooltip":"Disable tooltip"})]})}},q=["DefaultTooltip","DisableTooltp"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"args => <MITooltip {...args} />",...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
