import{j as o,B as l}from"./iframe-DGFkJhfE.js";import{T as n}from"./Tag-CZoXVwtj.js";import{T as i}from"./TagGroup-Dkmmrcsm.js";import{T as m}from"./Typography-CGMt1jxl.js";import"./preload-helper-PPVm8Dsz.js";import"./MITooltip-BZTeoM4p.js";import"./ClickAwayListener-CyD3T8uK.js";import"./useForkRef-BExS_xlt.js";import"./getReactElementRef-BFnh0O1O.js";import"./TransitionGroupContext-DuzFKmJr.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-C1E-rC9O.js";import"./DefaultPropsProvider-DuIoK-Qf.js";import"./Grow-iUc5g5eN.js";import"./useTheme-qK5_Ekhd.js";import"./styled-C90VEp9A.js";import"./utils-CvVM0mJE.js";import"./index-DMQEAvjn.js";import"./index-Bzf-WZE-.js";import"./useControlled-BhFKEjrk.js";import"./resolveComponentProps-CCj0rqZL.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-Dj3kKEVN.js";import"./Portal-DFwwq86s.js";import"./useSlotProps-B_fieIqS.js";import"./InfoRounded-BlW0eKFV.js";import"./createSvgIcon-sJdNY0zi.js";import"./SvgIcon-Dzg3u5XV.js";import"./ReportRounded-ByvpRd4p.js";import"./CheckCircleRounded-AtqxkemD.js";import"./Stack-C2E8yS4Z.js";import"./createStack-BPYB9sG0.js";import"./useThemeProps-DoDxLjjb.js";const g=["Pagamenti","Udienze","Riscossione","Anagrafe","Lorem Ipsum","Dolor","Sit amet","Consectetur"],H={title:"Components/Tag Group",component:i,args:{visibleItems:4}},s=a=>o.jsx(i,{...a,children:g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`))}),t=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"truncate"})]})})]}),p=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"wrap"})]})})]}),J=["Default","TruncateValueTag","WrapValueTag"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"args => <TagGroup {...args}>\n    {groupLabels.map((item: string, i: number) => <Tag key={`${i}-${item}`} value={item} />)}\n  </TagGroup>",...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => <Box width="400px" p="10px" sx={{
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
