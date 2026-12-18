import{r as d,j as t,B as r}from"./iframe-D9pxADbJ.js";import{M as i}from"./MITooltip-D3FFiAu_.js";import{B as m}from"./Button-De2W_bVt.js";import"./preload-helper-PPVm8Dsz.js";import"./ClickAwayListener-DQZebzmU.js";import"./useForkRef-C2GSIsxp.js";import"./getReactElementRef-DpAuYUPP.js";import"./TransitionGroupContext-CHiUu4h9.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-Cqg6zqTR.js";import"./DefaultPropsProvider-CzXC1c2t.js";import"./Grow-oXyUkLJj.js";import"./useTheme-psN3S_3B.js";import"./styled-CpHobJMs.js";import"./utils-DT1KH41N.js";import"./index-BLjSblg7.js";import"./index-DdBRZq04.js";import"./useControlled-DKgTKUeA.js";import"./resolveComponentProps-DROyJwXm.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-BOPAMYp2.js";import"./Portal-B0VMvwGk.js";import"./useSlotProps-COthk46l.js";import"./ButtonBase-DAMnZjr2.js";const O={title:"Components/MITooltip",component:i,args:{title:"This is a test",children:t.jsx(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:"Hover on this text to see the tooltip appears"})},argTypes:{title:{control:"text"},children:{table:{disable:!0}}}},x=s=>t.jsx(i,{...s}),o=x.bind({}),e={render:function(a){const[p,l]=d.useState(!1);return t.jsxs(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:[t.jsx(i,{...a,disabled:p,children:t.jsx(r,{children:"Hover on this text to see the tooltip appears."})}),t.jsx(m,{sx:{mt:"10px"},variant:"contained",onClick:()=>l(n=>!n),size:"small",children:p?"Enable tooltip":"Disable tooltip"})]})}},q=["DefaultTooltip","DisableTooltp"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"args => <MITooltip {...args} />",...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
