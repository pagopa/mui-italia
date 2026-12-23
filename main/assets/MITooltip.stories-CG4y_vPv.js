import{r as d,j as t,B as r}from"./iframe-BD5rYopZ.js";import{M as s}from"./MITooltip-DxL4852e.js";import{B as m}from"./Button-BGLE-5IJ.js";import"./preload-helper-PPVm8Dsz.js";import"./ClickAwayListener-C-8RJGK2.js";import"./useForkRef-C6xiNbhx.js";import"./utils-v9eLGMSH.js";import"./TransitionGroupContext-Bd6LeAoe.js";import"./index-2iHzPKxO.js";import"./index-Cw4ek6Zv.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-BUjicmjz.js";import"./DefaultPropsProvider-xkxqmp7p.js";import"./Grow-cLLqFTvf.js";import"./useTheme-BDokK8gC.js";import"./styled-jv3iL8k4.js";import"./useControlled-DBEx0pUi.js";import"./resolveComponentProps-CUsvH1jm.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-Co3iCT9H.js";import"./Portal-B1Z7d0TD.js";import"./useSlotProps-DcA5Jkch.js";import"./ButtonBase-C3Qc18Wp.js";const y={title:"Components/MITooltip",component:s,args:{title:"This is a test",children:t.jsx(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:"Hover on this text to see the tooltip appears"})},argTypes:{title:{control:"text"},children:{table:{disable:!0}}}},x=i=>t.jsx(s,{...i}),o=x.bind({}),e={render:function(a){const[p,l]=d.useState(!1);return t.jsxs(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:[t.jsx(s,{...a,disabled:p,children:t.jsx(r,{children:"Hover on this text to see the tooltip appears."})}),t.jsx(m,{sx:{mt:"10px"},variant:"contained",onClick:()=>l(n=>!n),size:"small",children:p?"Enable tooltip":"Disable tooltip"})]})}},O=["DefaultTooltip","DisableTooltp"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"args => <MITooltip {...args} />",...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...e.parameters?.docs?.source}}};export{o as DefaultTooltip,e as DisableTooltp,O as __namedExportsOrder,y as default};
