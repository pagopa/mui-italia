import{r as d,j as t,B as r}from"./iframe-D7RuA6ZW.js";import{M as i}from"./MITooltip-B_ETy3Zd.js";import{B as m}from"./Button-DHn3kzSu.js";import"./preload-helper-PPVm8Dsz.js";import"./ClickAwayListener-DBs-TCUV.js";import"./useForkRef-BdpTxZGh.js";import"./getReactElementRef-ly4xnINW.js";import"./TransitionGroupContext-Hy1C7ILg.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-CbgLLtAW.js";import"./DefaultPropsProvider-C2gqk_Ig.js";import"./Grow-DxDpsA6B.js";import"./useTheme-C-fkZCYo.js";import"./styled-CPSjko9M.js";import"./utils-B4WTGrDJ.js";import"./index-BbMtYcZg.js";import"./index-DHstggbw.js";import"./useControlled-Cu2sIp7Z.js";import"./resolveComponentProps-C6pRjnQ-.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-DHCWpvcZ.js";import"./Portal-CSF62okI.js";import"./useSlotProps-Dg-zoHB-.js";import"./ButtonBase-Bz-F4ubN.js";const O={title:"MI Components/MITooltip",component:i,args:{title:"This is a test",children:t.jsx(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:"Hover on this text to see the tooltip appears"})},argTypes:{title:{control:"text"},children:{table:{disable:!0}}}},x=s=>t.jsx(i,{...s}),o=x.bind({}),e={render:function(a){const[p,l]=d.useState(!1);return t.jsxs(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:[t.jsx(i,{...a,disabled:p,children:t.jsx(r,{children:"Hover on this text to see the tooltip appears."})}),t.jsx(m,{sx:{mt:"10px"},variant:"contained",onClick:()=>l(n=>!n),size:"small",children:p?"Enable tooltip":"Disable tooltip"})]})}},q=["DefaultTooltip","DisableTooltp"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"args => <MITooltip {...args} />",...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
