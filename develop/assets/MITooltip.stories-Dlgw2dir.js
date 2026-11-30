import{r as d,j as t,B as r}from"./iframe-DSElS9NY.js";import{M as i}from"./MITooltip-DrI8Lzfn.js";import{B as m}from"./Button-BHLxU3m_.js";import"./preload-helper-PPVm8Dsz.js";import"./ClickAwayListener-BWoV0nhA.js";import"./useForkRef-B_HpscDV.js";import"./getReactElementRef-CJdxqIg5.js";import"./TransitionGroupContext-CfQqSlPr.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-DBKUMUiD.js";import"./DefaultPropsProvider-sqfhFIlA.js";import"./Grow-QdzEBQXd.js";import"./useTheme-WukkgKg6.js";import"./styled-Bpemqx6S.js";import"./utils-D-bSLGZ8.js";import"./index-D8Uh_PBc.js";import"./index-CoWK68lR.js";import"./useControlled-Bb61Oo5M.js";import"./resolveComponentProps-DnoqIGt1.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-zD2kONNC.js";import"./Portal-C3Ai-bW2.js";import"./useSlotProps-uHJ0uVEU.js";import"./ButtonBase-SCHAK-eB.js";const O={title:"Components/MITooltip",component:i,args:{title:"This is a test",children:t.jsx(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:"Hover on this text to see the tooltip appears"})},argTypes:{title:{control:"text"},children:{table:{disable:!0}}}},x=s=>t.jsx(i,{...s}),o=x.bind({}),e={render:function(a){const[p,l]=d.useState(!1);return t.jsxs(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:[t.jsx(i,{...a,disabled:p,children:t.jsx(r,{children:"Hover on this text to see the tooltip appears."})}),t.jsx(m,{sx:{mt:"10px"},variant:"contained",onClick:()=>l(n=>!n),size:"small",children:p?"Enable tooltip":"Disable tooltip"})]})}},q=["DefaultTooltip","DisableTooltp"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"args => <MITooltip {...args} />",...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
