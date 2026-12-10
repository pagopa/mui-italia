import{j as o,B as l}from"./iframe-B9GV8ueC.js";import{T as n}from"./Tag-CFgHFkdC.js";import{T as i}from"./TagGroup-CnLP8E83.js";import{T as m}from"./Typography-BdFP7rl3.js";import"./preload-helper-PPVm8Dsz.js";import"./MITooltip-DSHhgyCG.js";import"./ClickAwayListener-V44IR80Y.js";import"./useForkRef-xH13rWgM.js";import"./getReactElementRef-u9S0zhsh.js";import"./TransitionGroupContext-CVtmqAe7.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-BfAKbILc.js";import"./DefaultPropsProvider-CV7AAJe3.js";import"./Grow-DIgH_Uo-.js";import"./useTheme-D586xyEM.js";import"./styled-B2J4XNrx.js";import"./utils-mmhPF69P.js";import"./index-qxTQ1oBN.js";import"./index-CZYlNZUr.js";import"./useControlled-ASioM5VD.js";import"./resolveComponentProps-CGF6_7kf.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-aZUy0T_E.js";import"./Portal-CKozrcaK.js";import"./useSlotProps-BrX57Wlg.js";import"./InfoRounded-xmLGVsyw.js";import"./createSvgIcon-DXOCs4ci.js";import"./SvgIcon-CiL32ipZ.js";import"./ReportRounded-9L8NIHEr.js";import"./CheckCircleRounded-DiX_PR9_.js";import"./Stack-bnYCieqi.js";import"./createStack-DE_ZHbnH.js";import"./useThemeProps-Hqw2uD7p.js";const g=["Pagamenti","Udienze","Riscossione","Anagrafe","Lorem Ipsum","Dolor","Sit amet","Consectetur"],H={title:"Components/Tag Group",component:i,args:{visibleItems:4}},s=a=>o.jsx(i,{...a,children:g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`))}),t=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"truncate"})]})})]}),p=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"wrap"})]})})]}),J=["Default","TruncateValueTag","WrapValueTag"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"args => <TagGroup {...args}>\n    {groupLabels.map((item: string, i: number) => <Tag key={`${i}-${item}`} value={item} />)}\n  </TagGroup>",...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => <Box width="400px" p="10px" sx={{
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
