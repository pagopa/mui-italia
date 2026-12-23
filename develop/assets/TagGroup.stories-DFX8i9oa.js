import{j as o,B as l}from"./iframe-BVLpe14g.js";import{T as n}from"./Tag-CWwLGqFJ.js";import{T as i}from"./TagGroup-jDvRN8yS.js";import{T as m}from"./Typography-C6sOAg0Q.js";import"./preload-helper-PPVm8Dsz.js";import"./MITooltip-7CHt6mGK.js";import"./ClickAwayListener-D7kFyrDR.js";import"./useForkRef-C2lsCeob.js";import"./getReactElementRef-BHfZmxda.js";import"./TransitionGroupContext-DXITDZwL.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-DGoeAoVm.js";import"./DefaultPropsProvider-DPSQB2GH.js";import"./Grow-4z6dkkk-.js";import"./useTheme-DnqPpJig.js";import"./styled-BiWrk-OW.js";import"./utils-DXaDSjpS.js";import"./index-BXq0gsfZ.js";import"./index-DB9AFyhZ.js";import"./useControlled-B1UsJm5M.js";import"./resolveComponentProps-BwNPjRxA.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-Cy6R4Jgq.js";import"./Portal-CA4JDm9z.js";import"./useSlotProps-BFV3fHso.js";import"./InfoRounded-CykjKZ08.js";import"./createSvgIcon-DbsIMFv5.js";import"./SvgIcon-jNX6RmMs.js";import"./ReportRounded-Cs9n-cld.js";import"./CheckCircleRounded-C9ARGthX.js";import"./Stack-CkpI1YJx.js";import"./createStack-C-R3GxUN.js";import"./useThemeProps-CgJHIWYa.js";const g=["Pagamenti","Udienze","Riscossione","Anagrafe","Lorem Ipsum","Dolor","Sit amet","Consectetur"],H={title:"Components/Tag Group",component:i,args:{visibleItems:4}},s=a=>o.jsx(i,{...a,children:g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`))}),t=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"truncate"})]})})]}),p=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"wrap"})]})})]}),J=["Default","TruncateValueTag","WrapValueTag"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"args => <TagGroup {...args}>\n    {groupLabels.map((item: string, i: number) => <Tag key={`${i}-${item}`} value={item} />)}\n  </TagGroup>",...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => <Box width="400px" p="10px" sx={{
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
