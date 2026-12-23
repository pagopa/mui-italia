import{r as d,j as t,B as r}from"./iframe-n6CvlZUU.js";import{M as i}from"./MITooltip-DDSy7RwB.js";import{B as m}from"./Button-uRwDj4gM.js";import"./preload-helper-PPVm8Dsz.js";import"./ClickAwayListener-Cu5nEGMt.js";import"./useForkRef-DwhitwAw.js";import"./getReactElementRef-BquhVAMD.js";import"./TransitionGroupContext-BC9J4Ky7.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-BGNRP40h.js";import"./DefaultPropsProvider-DBj3H9hO.js";import"./Grow-CrkEFCV3.js";import"./useTheme-DpkdsCyX.js";import"./styled-Cy8jgEn9.js";import"./utils-Ctr4INVZ.js";import"./index-Cmt3vnE5.js";import"./index-DitWAbrC.js";import"./useControlled-Dv7P1dPk.js";import"./resolveComponentProps-VnDI81XX.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-DfoyWOlC.js";import"./Portal-uXP-PwI-.js";import"./useSlotProps-B3VsiTWw.js";import"./ButtonBase-CNF6fwCC.js";const O={title:"MI Components/MITooltip",component:i,args:{title:"This is a test",children:t.jsx(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:"Hover on this text to see the tooltip appears"})},argTypes:{title:{control:"text"},children:{table:{disable:!0}}}},x=s=>t.jsx(i,{...s}),o=x.bind({}),e={render:function(a){const[p,l]=d.useState(!1);return t.jsxs(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:[t.jsx(i,{...a,disabled:p,children:t.jsx(r,{children:"Hover on this text to see the tooltip appears."})}),t.jsx(m,{sx:{mt:"10px"},variant:"contained",onClick:()=>l(n=>!n),size:"small",children:p?"Enable tooltip":"Disable tooltip"})]})}},q=["DefaultTooltip","DisableTooltp"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"args => <MITooltip {...args} />",...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
