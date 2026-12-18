import{j as o,B as l}from"./iframe-D9pxADbJ.js";import{T as n}from"./Tag-BfHd4olp.js";import{T as i}from"./TagGroup-DwCsVzfC.js";import{T as m}from"./Typography-D8pN5Yip.js";import"./preload-helper-PPVm8Dsz.js";import"./MITooltip-D3FFiAu_.js";import"./ClickAwayListener-DQZebzmU.js";import"./useForkRef-C2GSIsxp.js";import"./getReactElementRef-DpAuYUPP.js";import"./TransitionGroupContext-CHiUu4h9.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-Cqg6zqTR.js";import"./DefaultPropsProvider-CzXC1c2t.js";import"./Grow-oXyUkLJj.js";import"./useTheme-psN3S_3B.js";import"./styled-CpHobJMs.js";import"./utils-DT1KH41N.js";import"./index-BLjSblg7.js";import"./index-DdBRZq04.js";import"./useControlled-DKgTKUeA.js";import"./resolveComponentProps-DROyJwXm.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-BOPAMYp2.js";import"./Portal-B0VMvwGk.js";import"./useSlotProps-COthk46l.js";import"./InfoRounded-D-2JFJRX.js";import"./createSvgIcon-DPQ6_HK5.js";import"./SvgIcon-kvWrHHZO.js";import"./ReportRounded-Q8jbLJZz.js";import"./CheckCircleRounded-BIdbk2gp.js";import"./Stack-D47Zbe-t.js";import"./createStack-ClfgY_bJ.js";import"./useThemeProps-BrHS1cUU.js";const g=["Pagamenti","Udienze","Riscossione","Anagrafe","Lorem Ipsum","Dolor","Sit amet","Consectetur"],H={title:"Components/Tag Group",component:i,args:{visibleItems:4}},s=a=>o.jsx(i,{...a,children:g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`))}),t=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"truncate"})]})})]}),p=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"wrap"})]})})]}),J=["Default","TruncateValueTag","WrapValueTag"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"args => <TagGroup {...args}>\n    {groupLabels.map((item: string, i: number) => <Tag key={`${i}-${item}`} value={item} />)}\n  </TagGroup>",...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => <Box width="400px" p="10px" sx={{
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
