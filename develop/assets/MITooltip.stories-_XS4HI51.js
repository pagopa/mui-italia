import{r as d,j as t,B as r}from"./iframe-BfVVco0E.js";import{M as i}from"./MITooltip-AS7Qvevj.js";import{B as m}from"./Button-BoyhkkML.js";import"./preload-helper-PPVm8Dsz.js";import"./ClickAwayListener-BUgtPK90.js";import"./useForkRef-CLm3_x1C.js";import"./getReactElementRef-CZTvjMcS.js";import"./TransitionGroupContext-CM8ir5Lc.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-C9tkp0Ag.js";import"./DefaultPropsProvider-B0gdtbPP.js";import"./Grow-z2jyTdal.js";import"./useTheme-D8zc91wb.js";import"./styled-D-t4xGf_.js";import"./utils-D3REeY-n.js";import"./index-DMtZY_7U.js";import"./index-NfYBhYZS.js";import"./useControlled-BvAi7sCV.js";import"./resolveComponentProps-B7H8r6fo.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-DZzXnHPu.js";import"./Portal-RU8mIM6z.js";import"./useSlotProps-BUg8Wh2O.js";import"./ButtonBase-ChdoeAIi.js";const O={title:"MI Components/MITooltip",component:i,args:{title:"This is a test",children:t.jsx(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:"Hover on this text to see the tooltip appears"})},argTypes:{title:{control:"text"},children:{table:{disable:!0}}}},x=s=>t.jsx(i,{...s}),o=x.bind({}),e={render:function(a){const[p,l]=d.useState(!1);return t.jsxs(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:[t.jsx(i,{...a,disabled:p,children:t.jsx(r,{children:"Hover on this text to see the tooltip appears."})}),t.jsx(m,{sx:{mt:"10px"},variant:"contained",onClick:()=>l(n=>!n),size:"small",children:p?"Enable tooltip":"Disable tooltip"})]})}},q=["DefaultTooltip","DisableTooltp"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"args => <MITooltip {...args} />",...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
