import{r as d,j as t,B as r}from"./iframe-BVLpe14g.js";import{M as i}from"./MITooltip-7CHt6mGK.js";import{B as m}from"./Button-CRU6r8Iu.js";import"./preload-helper-PPVm8Dsz.js";import"./ClickAwayListener-D7kFyrDR.js";import"./useForkRef-C2lsCeob.js";import"./getReactElementRef-BHfZmxda.js";import"./TransitionGroupContext-DXITDZwL.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-DGoeAoVm.js";import"./DefaultPropsProvider-DPSQB2GH.js";import"./Grow-4z6dkkk-.js";import"./useTheme-DnqPpJig.js";import"./styled-BiWrk-OW.js";import"./utils-DXaDSjpS.js";import"./index-BXq0gsfZ.js";import"./index-DB9AFyhZ.js";import"./useControlled-B1UsJm5M.js";import"./resolveComponentProps-BwNPjRxA.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-Cy6R4Jgq.js";import"./Portal-CA4JDm9z.js";import"./useSlotProps-BFV3fHso.js";import"./ButtonBase-BOUa1cbC.js";const O={title:"MI Components/MITooltip",component:i,args:{title:"This is a test",children:t.jsx(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:"Hover on this text to see the tooltip appears"})},argTypes:{title:{control:"text"},children:{table:{disable:!0}}}},x=s=>t.jsx(i,{...s}),o=x.bind({}),e={render:function(a){const[p,l]=d.useState(!1);return t.jsxs(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:[t.jsx(i,{...a,disabled:p,children:t.jsx(r,{children:"Hover on this text to see the tooltip appears."})}),t.jsx(m,{sx:{mt:"10px"},variant:"contained",onClick:()=>l(n=>!n),size:"small",children:p?"Enable tooltip":"Disable tooltip"})]})}},q=["DefaultTooltip","DisableTooltp"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"args => <MITooltip {...args} />",...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
