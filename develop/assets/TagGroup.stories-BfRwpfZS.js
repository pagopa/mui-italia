import{j as o,B as l}from"./iframe-BfVVco0E.js";import{T as n}from"./Tag-B5IFPseE.js";import{T as i}from"./TagGroup-B-tpMnPX.js";import{T as m}from"./Typography-CJwczME4.js";import"./preload-helper-PPVm8Dsz.js";import"./MITooltip-AS7Qvevj.js";import"./ClickAwayListener-BUgtPK90.js";import"./useForkRef-CLm3_x1C.js";import"./getReactElementRef-CZTvjMcS.js";import"./TransitionGroupContext-CM8ir5Lc.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-C9tkp0Ag.js";import"./DefaultPropsProvider-B0gdtbPP.js";import"./Grow-z2jyTdal.js";import"./useTheme-D8zc91wb.js";import"./styled-D-t4xGf_.js";import"./utils-D3REeY-n.js";import"./index-DMtZY_7U.js";import"./index-NfYBhYZS.js";import"./useControlled-BvAi7sCV.js";import"./resolveComponentProps-B7H8r6fo.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-DZzXnHPu.js";import"./Portal-RU8mIM6z.js";import"./useSlotProps-BUg8Wh2O.js";import"./InfoRounded-Cv1SgJ9i.js";import"./createSvgIcon-EVK6DBc7.js";import"./SvgIcon-BhUg7r2U.js";import"./ReportRounded-D4UTbWt9.js";import"./CheckCircleRounded-DCg3ELPK.js";import"./Stack-8WVV86JU.js";import"./createStack-B1NQRQ_J.js";import"./useThemeProps-Bqx9In78.js";const g=["Pagamenti","Udienze","Riscossione","Anagrafe","Lorem Ipsum","Dolor","Sit amet","Consectetur"],H={title:"Components/Tag Group",component:i,args:{visibleItems:4}},s=a=>o.jsx(i,{...a,children:g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`))}),t=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"truncate"})]})})]}),p=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"wrap"})]})})]}),J=["Default","TruncateValueTag","WrapValueTag"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"args => <TagGroup {...args}>\n    {groupLabels.map((item: string, i: number) => <Tag key={`${i}-${item}`} value={item} />)}\n  </TagGroup>",...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => <Box width="400px" p="10px" sx={{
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
