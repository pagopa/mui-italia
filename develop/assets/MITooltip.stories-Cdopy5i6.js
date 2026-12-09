import{r as d,j as t,B as r}from"./iframe-DIHOV0GC.js";import{M as i}from"./MITooltip-CNwuLq2z.js";import{B as m}from"./Button-B9MLrfbZ.js";import"./preload-helper-PPVm8Dsz.js";import"./ClickAwayListener-DwUqvrPk.js";import"./useForkRef-BjvSjovb.js";import"./getReactElementRef-BQg48kvD.js";import"./TransitionGroupContext-s7j4oZgl.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-BJIfP5nu.js";import"./DefaultPropsProvider-q0GwYWai.js";import"./Grow-BGEmZzpR.js";import"./useTheme-oGtc6zOk.js";import"./styled-DW0FEVlA.js";import"./utils-CkGVsfez.js";import"./index-miEkeBt2.js";import"./index-CO45u6-S.js";import"./useControlled-DcEzlTya.js";import"./resolveComponentProps-D79eC0MU.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-BhDQ9Y96.js";import"./Portal-P_JkFD15.js";import"./useSlotProps-DcyGKnHc.js";import"./ButtonBase-75B4wEw4.js";const O={title:"Components/MITooltip",component:i,args:{title:"This is a test",children:t.jsx(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:"Hover on this text to see the tooltip appears"})},argTypes:{title:{control:"text"},children:{table:{disable:!0}}}},x=s=>t.jsx(i,{...s}),o=x.bind({}),e={render:function(a){const[p,l]=d.useState(!1);return t.jsxs(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:[t.jsx(i,{...a,disabled:p,children:t.jsx(r,{children:"Hover on this text to see the tooltip appears."})}),t.jsx(m,{sx:{mt:"10px"},variant:"contained",onClick:()=>l(n=>!n),size:"small",children:p?"Enable tooltip":"Disable tooltip"})]})}},q=["DefaultTooltip","DisableTooltp"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"args => <MITooltip {...args} />",...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
