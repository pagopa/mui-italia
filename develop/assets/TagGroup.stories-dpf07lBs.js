import{j as o,B as l}from"./iframe-VnlSrvq-.js";import{T as n}from"./Tag-SmuVsPTf.js";import{T as i}from"./TagGroup-Bc_GSSq4.js";import{T as m}from"./Typography-BDT2ukpo.js";import"./preload-helper-PPVm8Dsz.js";import"./MITooltip-t9B7XHZK.js";import"./ClickAwayListener-DeGMP_HM.js";import"./useForkRef-CvZZpyha.js";import"./getReactElementRef-DkQ_LtjG.js";import"./TransitionGroupContext-EFK55Jy4.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-F3O8Xu8j.js";import"./DefaultPropsProvider-iAkn49De.js";import"./Grow-CNasw1m8.js";import"./useTheme-D2po3ChE.js";import"./styled-Xbfdm94r.js";import"./utils-ClcWNZ2x.js";import"./index-CRGqJ3_K.js";import"./index-DGr2SMnO.js";import"./useControlled-DGIi8UMB.js";import"./resolveComponentProps-KkY68Bzj.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-B6EsOPR5.js";import"./Portal-D-QLoOF7.js";import"./useSlotProps-CicujNDF.js";import"./InfoRounded-BFWRFrkZ.js";import"./createSvgIcon-DvTtrJOO.js";import"./SvgIcon-1WF6xLnN.js";import"./ReportRounded-BjymDKI-.js";import"./CheckCircleRounded-Dr_U1e_m.js";import"./Stack-CPdYuuQX.js";import"./createStack-CacLbXav.js";import"./useThemeProps-XRnHN-er.js";const g=["Pagamenti","Udienze","Riscossione","Anagrafe","Lorem Ipsum","Dolor","Sit amet","Consectetur"],H={title:"Components/Tag Group",component:i,args:{visibleItems:4}},s=a=>o.jsx(i,{...a,children:g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`))}),t=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"truncate"})]})})]}),p=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"wrap"})]})})]}),J=["Default","TruncateValueTag","WrapValueTag"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"args => <TagGroup {...args}>\n    {groupLabels.map((item: string, i: number) => <Tag key={`${i}-${item}`} value={item} />)}\n  </TagGroup>",...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => <Box width="400px" p="10px" sx={{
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
