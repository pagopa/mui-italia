import{r as d,j as t,B as r}from"./iframe-Bs7VbT2X.js";import{M as i}from"./MITooltip-fudbCeH9.js";import{B as m}from"./Button-QQNuyc0i.js";import"./preload-helper-PPVm8Dsz.js";import"./ClickAwayListener-CH4yb6js.js";import"./useForkRef-DHnlOtlO.js";import"./getReactElementRef-Um6AsQNq.js";import"./TransitionGroupContext-BjwZr_Ip.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-B5-Nnj5r.js";import"./DefaultPropsProvider-BF9uH3u0.js";import"./Grow-Ckk_8I19.js";import"./useTheme-B_oqDkg0.js";import"./styled-C8AOIT-r.js";import"./utils-D49_jxe3.js";import"./index-D1VdqO0Q.js";import"./index-Dqy6KV6J.js";import"./useControlled-CHHGq958.js";import"./resolveComponentProps-CCPI074o.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-ChS-eCNh.js";import"./Portal-D0fJSF5e.js";import"./useSlotProps-izgSBJYT.js";import"./ButtonBase-DYGoF98o.js";const O={title:"Components/MITooltip",component:i,args:{title:"This is a test",children:t.jsx(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:"Hover on this text to see the tooltip appears"})},argTypes:{title:{control:"text"},children:{table:{disable:!0}}}},x=s=>t.jsx(i,{...s}),o=x.bind({}),e={render:function(a){const[p,l]=d.useState(!1);return t.jsxs(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:[t.jsx(i,{...a,disabled:p,children:t.jsx(r,{children:"Hover on this text to see the tooltip appears."})}),t.jsx(m,{sx:{mt:"10px"},variant:"contained",onClick:()=>l(n=>!n),size:"small",children:p?"Enable tooltip":"Disable tooltip"})]})}},q=["DefaultTooltip","DisableTooltp"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"args => <MITooltip {...args} />",...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
