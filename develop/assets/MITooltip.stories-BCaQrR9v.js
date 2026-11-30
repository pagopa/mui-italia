import{r as d,j as t,B as r}from"./iframe-VnlSrvq-.js";import{M as i}from"./MITooltip-t9B7XHZK.js";import{B as m}from"./Button-CsFprjpy.js";import"./preload-helper-PPVm8Dsz.js";import"./ClickAwayListener-DeGMP_HM.js";import"./useForkRef-CvZZpyha.js";import"./getReactElementRef-DkQ_LtjG.js";import"./TransitionGroupContext-EFK55Jy4.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-F3O8Xu8j.js";import"./DefaultPropsProvider-iAkn49De.js";import"./Grow-CNasw1m8.js";import"./useTheme-D2po3ChE.js";import"./styled-Xbfdm94r.js";import"./utils-ClcWNZ2x.js";import"./index-CRGqJ3_K.js";import"./index-DGr2SMnO.js";import"./useControlled-DGIi8UMB.js";import"./resolveComponentProps-KkY68Bzj.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-B6EsOPR5.js";import"./Portal-D-QLoOF7.js";import"./useSlotProps-CicujNDF.js";import"./ButtonBase-BtgNYsMX.js";const O={title:"Components/MITooltip",component:i,args:{title:"This is a test",children:t.jsx(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:"Hover on this text to see the tooltip appears"})},argTypes:{title:{control:"text"},children:{table:{disable:!0}}}},x=s=>t.jsx(i,{...s}),o=x.bind({}),e={render:function(a){const[p,l]=d.useState(!1);return t.jsxs(r,{p:"8px",border:"1px solid blue",borderRadius:"4px",width:"300px",children:[t.jsx(i,{...a,disabled:p,children:t.jsx(r,{children:"Hover on this text to see the tooltip appears."})}),t.jsx(m,{sx:{mt:"10px"},variant:"contained",onClick:()=>l(n=>!n),size:"small",children:p?"Enable tooltip":"Disable tooltip"})]})}},q=["DefaultTooltip","DisableTooltp"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"args => <MITooltip {...args} />",...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
