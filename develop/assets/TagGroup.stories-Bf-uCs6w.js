import{j as o,B as l}from"./iframe-Bs7VbT2X.js";import{T as n}from"./Tag-Bj_0VcPw.js";import{T as i}from"./TagGroup-DpWoY1cB.js";import{T as m}from"./Typography-DssH4QmB.js";import"./preload-helper-PPVm8Dsz.js";import"./MITooltip-fudbCeH9.js";import"./ClickAwayListener-CH4yb6js.js";import"./useForkRef-DHnlOtlO.js";import"./getReactElementRef-Um6AsQNq.js";import"./TransitionGroupContext-BjwZr_Ip.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-B5-Nnj5r.js";import"./DefaultPropsProvider-BF9uH3u0.js";import"./Grow-Ckk_8I19.js";import"./useTheme-B_oqDkg0.js";import"./styled-C8AOIT-r.js";import"./utils-D49_jxe3.js";import"./index-D1VdqO0Q.js";import"./index-Dqy6KV6J.js";import"./useControlled-CHHGq958.js";import"./resolveComponentProps-CCPI074o.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-ChS-eCNh.js";import"./Portal-D0fJSF5e.js";import"./useSlotProps-izgSBJYT.js";import"./InfoRounded-BGKPODad.js";import"./createSvgIcon-D_Rm6Mbc.js";import"./SvgIcon-D8RX8ySJ.js";import"./ReportRounded-DJ-EkixE.js";import"./CheckCircleRounded-B5qACXYR.js";import"./Stack-TDecUtze.js";import"./createStack-N_nT_S_n.js";import"./useThemeProps-iM5e6pj7.js";const g=["Pagamenti","Udienze","Riscossione","Anagrafe","Lorem Ipsum","Dolor","Sit amet","Consectetur"],H={title:"Components/Tag Group",component:i,args:{visibleItems:4}},s=a=>o.jsx(i,{...a,children:g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`))}),t=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"truncate"})]})})]}),p=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"wrap"})]})})]}),J=["Default","TruncateValueTag","WrapValueTag"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"args => <TagGroup {...args}>\n    {groupLabels.map((item: string, i: number) => <Tag key={`${i}-${item}`} value={item} />)}\n  </TagGroup>",...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => <Box width="400px" p="10px" sx={{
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
