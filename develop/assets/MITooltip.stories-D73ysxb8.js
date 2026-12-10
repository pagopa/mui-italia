import{r as d,j as t,B as r}from"./iframe-DGFkJhfE.js";import{M as i}from"./MITooltip-BZTeoM4p.js";import{B as m}from"./Button-BxITLRiG.js";import"./preload-helper-PPVm8Dsz.js";import"./ClickAwayListener-CyD3T8uK.js";import"./useForkRef-BExS_xlt.js";import"./getReactElementRef-BFnh0O1O.js";import"./TransitionGroupContext-DuzFKmJr.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-C1E-rC9O.js";import"./DefaultPropsProvider-DuIoK-Qf.js";import"./Grow-iUc5g5eN.js";import"./useTheme-qK5_Ekhd.js";import"./styled-C90VEp9A.js";import"./utils-CvVM0mJE.js";import"./index-DMQEAvjn.js";import"./index-Bzf-WZE-.js";import"./useControlled-BhFKEjrk.js";import"./resolveComponentProps-CCj0rqZL.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-Dj3kKEVN.js";import"./Portal-DFwwq86s.js";import"./useSlotProps-B_fieIqS.js";import"./ButtonBase-Cn1hmYqE.js";const O={title:"Components/MITooltip",component:i,args:{title:"This is a test",children:t.jsx(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:"Hover on this text to see the tooltip appears"})},argTypes:{title:{control:"text"},children:{table:{disable:!0}}}},x=s=>t.jsx(i,{...s}),o=x.bind({}),e={render:function(a){const[p,l]=d.useState(!1);return t.jsxs(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:[t.jsx(i,{...a,disabled:p,children:t.jsx(r,{children:"Hover on this text to see the tooltip appears."})}),t.jsx(m,{sx:{mt:"10px"},variant:"contained",onClick:()=>l(n=>!n),size:"small",children:p?"Enable tooltip":"Disable tooltip"})]})}},q=["DefaultTooltip","DisableTooltp"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"args => <MITooltip {...args} />",...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
