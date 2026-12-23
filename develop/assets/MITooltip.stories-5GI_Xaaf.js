import{r as d,j as t,B as r}from"./iframe-BPY6-S37.js";import{M as i}from"./MITooltip-BXdrCKAq.js";import{B as m}from"./Button-DFhv7L5O.js";import"./preload-helper-PPVm8Dsz.js";import"./ClickAwayListener-D83p06kb.js";import"./useForkRef-C8Qp_XOb.js";import"./getReactElementRef-43Gm-YkW.js";import"./TransitionGroupContext-DEiGDx1m.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-BV3ofmrE.js";import"./DefaultPropsProvider-DnlnNX0j.js";import"./Grow-BmJWUKxy.js";import"./useTheme-DH5f4YVv.js";import"./styled-DvBN27HO.js";import"./utils-TY3Oh3Oh.js";import"./index-BXmBLOgw.js";import"./index-Cg3S06nV.js";import"./useControlled-DJBwcjO0.js";import"./resolveComponentProps-CSYTbNUe.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-BfI2eu7x.js";import"./Portal-DmrJIbxE.js";import"./useSlotProps-DKCH7qbE.js";import"./ButtonBase-BaD8Cx8h.js";const O={title:"MI Components/MITooltip",component:i,args:{title:"This is a test",children:t.jsx(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:"Hover on this text to see the tooltip appears"})},argTypes:{title:{control:"text"},children:{table:{disable:!0}}}},x=s=>t.jsx(i,{...s}),o=x.bind({}),e={render:function(a){const[p,l]=d.useState(!1);return t.jsxs(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:[t.jsx(i,{...a,disabled:p,children:t.jsx(r,{children:"Hover on this text to see the tooltip appears."})}),t.jsx(m,{sx:{mt:"10px"},variant:"contained",onClick:()=>l(n=>!n),size:"small",children:p?"Enable tooltip":"Disable tooltip"})]})}},q=["DefaultTooltip","DisableTooltp"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"args => <MITooltip {...args} />",...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
