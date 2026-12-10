import{r as d,j as t,B as r}from"./iframe-B9GV8ueC.js";import{M as i}from"./MITooltip-DSHhgyCG.js";import{B as m}from"./Button-B0TobHeC.js";import"./preload-helper-PPVm8Dsz.js";import"./ClickAwayListener-V44IR80Y.js";import"./useForkRef-xH13rWgM.js";import"./getReactElementRef-u9S0zhsh.js";import"./TransitionGroupContext-CVtmqAe7.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-BfAKbILc.js";import"./DefaultPropsProvider-CV7AAJe3.js";import"./Grow-DIgH_Uo-.js";import"./useTheme-D586xyEM.js";import"./styled-B2J4XNrx.js";import"./utils-mmhPF69P.js";import"./index-qxTQ1oBN.js";import"./index-CZYlNZUr.js";import"./useControlled-ASioM5VD.js";import"./resolveComponentProps-CGF6_7kf.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-aZUy0T_E.js";import"./Portal-CKozrcaK.js";import"./useSlotProps-BrX57Wlg.js";import"./ButtonBase-CDePLYeR.js";const O={title:"Components/MITooltip",component:i,args:{title:"This is a test",children:t.jsx(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:"Hover on this text to see the tooltip appears"})},argTypes:{title:{control:"text"},children:{table:{disable:!0}}}},x=s=>t.jsx(i,{...s}),o=x.bind({}),e={render:function(a){const[p,l]=d.useState(!1);return t.jsxs(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:[t.jsx(i,{...a,disabled:p,children:t.jsx(r,{children:"Hover on this text to see the tooltip appears."})}),t.jsx(m,{sx:{mt:"10px"},variant:"contained",onClick:()=>l(n=>!n),size:"small",children:p?"Enable tooltip":"Disable tooltip"})]})}},q=["DefaultTooltip","DisableTooltp"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"args => <MITooltip {...args} />",...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
