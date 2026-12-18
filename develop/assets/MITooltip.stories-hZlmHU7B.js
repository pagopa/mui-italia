import{r as d,j as t,B as r}from"./iframe-Bf4sUc16.js";import{M as i}from"./MITooltip--dvFPbdF.js";import{B as m}from"./Button-p4Aox7-l.js";import"./preload-helper-PPVm8Dsz.js";import"./ClickAwayListener-q1VqLzzk.js";import"./useForkRef-CaYqQnbK.js";import"./getReactElementRef-DjPVIwGM.js";import"./TransitionGroupContext-Rl2pVCQx.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-pu1wALW0.js";import"./DefaultPropsProvider-BV3t2K6a.js";import"./Grow-DRsewDdT.js";import"./useTheme-CecFN-Yk.js";import"./styled-BoBES9fg.js";import"./utils-SQDjWJPv.js";import"./index-DmuiKXgf.js";import"./index-BRMra3D3.js";import"./useControlled-qZXRIMAf.js";import"./resolveComponentProps-D84Y7hCg.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-pcg_T1Av.js";import"./Portal-I9iYHEGI.js";import"./useSlotProps-5-sUZBkY.js";import"./ButtonBase-CNB47EbU.js";const O={title:"MI Components/MITooltip",component:i,args:{title:"This is a test",children:t.jsx(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:"Hover on this text to see the tooltip appears"})},argTypes:{title:{control:"text"},children:{table:{disable:!0}}}},x=s=>t.jsx(i,{...s}),o=x.bind({}),e={render:function(a){const[p,l]=d.useState(!1);return t.jsxs(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:[t.jsx(i,{...a,disabled:p,children:t.jsx(r,{children:"Hover on this text to see the tooltip appears."})}),t.jsx(m,{sx:{mt:"10px"},variant:"contained",onClick:()=>l(n=>!n),size:"small",children:p?"Enable tooltip":"Disable tooltip"})]})}},q=["DefaultTooltip","DisableTooltp"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"args => <MITooltip {...args} />",...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
