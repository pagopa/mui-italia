import{j as o,B as l}from"./iframe-CeLBc0dz.js";import{T as n}from"./Tag-cG3BWNLO.js";import{T as i}from"./TagGroup-QYbbFtgT.js";import{T as m}from"./Typography-WFZKSqDx.js";import"./preload-helper-PPVm8Dsz.js";import"./MITooltip-DQH_jHjr.js";import"./ClickAwayListener-D4PYWxv7.js";import"./useForkRef-X3VYGZ_7.js";import"./getReactElementRef-DxMP1eWb.js";import"./TransitionGroupContext-CExS26Lz.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-Bevw_Lo_.js";import"./DefaultPropsProvider-D0IZ1265.js";import"./Grow-DcOi3LV6.js";import"./useTheme-CaOESCDr.js";import"./styled-B_jG8kcf.js";import"./utils-BoZLusqV.js";import"./index-rWhz5kQQ.js";import"./index-TZKews21.js";import"./useControlled-BoogJSaS.js";import"./resolveComponentProps-C8Pnp7Hf.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-DXHdpjYa.js";import"./Portal-BocVxqeS.js";import"./useSlotProps-C_TfYdKB.js";import"./InfoRounded-VnNaWCRA.js";import"./createSvgIcon-D-CjQ6xo.js";import"./SvgIcon-BjsV9MMt.js";import"./ReportRounded-Cu1etG5w.js";import"./CheckCircleRounded-DYBh-MKn.js";import"./Stack-ZziQykLU.js";import"./createStack-B9duSbi7.js";import"./useThemeProps-BwPrxi-O.js";const g=["Pagamenti","Udienze","Riscossione","Anagrafe","Lorem Ipsum","Dolor","Sit amet","Consectetur"],H={title:"Components/Tag Group",component:i,args:{visibleItems:4}},s=a=>o.jsx(i,{...a,children:g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`))}),t=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"truncate"})]})})]}),p=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"wrap"})]})})]}),J=["Default","TruncateValueTag","WrapValueTag"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"args => <TagGroup {...args}>\n    {groupLabels.map((item: string, i: number) => <Tag key={`${i}-${item}`} value={item} />)}\n  </TagGroup>",...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => <Box width="400px" p="10px" sx={{
  border: \`1px solid blue\`,
  borderRadius: '5px'
}}>
    <Typography variant="body1">Tags must be in this Box</Typography>
    <hr />
    <TagGroup {...args}>
      <>
        {groupLabels.map((item: string, i: number) => <Tag key={\`\${i}-\${item}\`} value={item} />)}
        <Tag value="It'saverylonglonglonglonglonglonglonglonglonglonglongvalue" mode="truncate" />
      </>
    </TagGroup>
  </Box>`,...t.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`args => <Box width="400px" p="10px" sx={{
  border: \`1px solid blue\`,
  borderRadius: '5px'
}}>
    <Typography variant="body1">Tags must be in this Box</Typography>
    <hr />
    <TagGroup {...args}>
      <>
        {groupLabels.map((item: string, i: number) => <Tag key={\`\${i}-\${item}\`} value={item} />)}
        <Tag value="It'saverylonglonglonglonglonglonglonglonglonglonglongvalue" mode="wrap" />
      </>
    </TagGroup>
  </Box>`,...p.parameters?.docs?.source}}};export{s as Default,t as TruncateValueTag,p as WrapValueTag,J as __namedExportsOrder,H as default};
