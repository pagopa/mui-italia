import{j as o,B as l}from"./iframe-DIHOV0GC.js";import{T as n}from"./Tag-clTcLkXy.js";import{T as i}from"./TagGroup-ChYtR6KQ.js";import{T as m}from"./Typography-CMgltH5G.js";import"./preload-helper-PPVm8Dsz.js";import"./MITooltip-CNwuLq2z.js";import"./ClickAwayListener-DwUqvrPk.js";import"./useForkRef-BjvSjovb.js";import"./getReactElementRef-BQg48kvD.js";import"./TransitionGroupContext-s7j4oZgl.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-BJIfP5nu.js";import"./DefaultPropsProvider-q0GwYWai.js";import"./Grow-BGEmZzpR.js";import"./useTheme-oGtc6zOk.js";import"./styled-DW0FEVlA.js";import"./utils-CkGVsfez.js";import"./index-miEkeBt2.js";import"./index-CO45u6-S.js";import"./useControlled-DcEzlTya.js";import"./resolveComponentProps-D79eC0MU.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-BhDQ9Y96.js";import"./Portal-P_JkFD15.js";import"./useSlotProps-DcyGKnHc.js";import"./InfoRounded-BH25BcxW.js";import"./createSvgIcon-DKhjW1Lo.js";import"./SvgIcon-CPqGf4BP.js";import"./ReportRounded-CQgz9I9g.js";import"./CheckCircleRounded-Desk-aMq.js";import"./Stack-qNBwrQdT.js";import"./createStack-DAFPtWmL.js";import"./useThemeProps-KM0Wtv9h.js";const g=["Pagamenti","Udienze","Riscossione","Anagrafe","Lorem Ipsum","Dolor","Sit amet","Consectetur"],H={title:"Components/Tag Group",component:i,args:{visibleItems:4}},s=a=>o.jsx(i,{...a,children:g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`))}),t=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"truncate"})]})})]}),p=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"wrap"})]})})]}),J=["Default","TruncateValueTag","WrapValueTag"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"args => <TagGroup {...args}>\n    {groupLabels.map((item: string, i: number) => <Tag key={`${i}-${item}`} value={item} />)}\n  </TagGroup>",...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => <Box width="400px" p="10px" sx={{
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
