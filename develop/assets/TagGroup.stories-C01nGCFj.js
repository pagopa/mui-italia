import{j as o,B as l}from"./iframe-18mgCAb3.js";import{T as n}from"./Tag-CdkLZP4b.js";import{T as i}from"./TagGroup-6CF-bltV.js";import{T as m}from"./Typography-CJbBVUsV.js";import"./preload-helper-PPVm8Dsz.js";import"./MITooltip-nPghA8Ow.js";import"./ClickAwayListener-rvOWWL53.js";import"./useForkRef-CR2utiFE.js";import"./getReactElementRef-C0GHrBW4.js";import"./TransitionGroupContext-8W-v9GuN.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-CfUxNk6G.js";import"./DefaultPropsProvider-itoBdKzZ.js";import"./Grow-BdTczqDc.js";import"./useTheme-Daa5grhA.js";import"./styled-LkaxCA4K.js";import"./utils-D0rlmCnL.js";import"./index-CIxvp5jk.js";import"./index-DD6bBjzj.js";import"./useControlled-ykT-St1w.js";import"./resolveComponentProps--uUJnIYM.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-8ssjvBa9.js";import"./Portal-C244yIku.js";import"./useSlotProps-B8n-jBvI.js";import"./InfoRounded-D8l3R9yY.js";import"./createSvgIcon-BQq2mmyI.js";import"./SvgIcon-cFZ8E77U.js";import"./ReportRounded-DnXn_sqg.js";import"./CheckCircleRounded-BVFlwQwW.js";import"./Stack-7r7cHcrC.js";import"./createStack-vPMrKHZq.js";import"./useThemeProps-CY-lBf4K.js";const g=["Pagamenti","Udienze","Riscossione","Anagrafe","Lorem Ipsum","Dolor","Sit amet","Consectetur"],H={title:"Components/Tag Group",component:i,args:{visibleItems:4}},s=a=>o.jsx(i,{...a,children:g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`))}),t=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"truncate"})]})})]}),p=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"wrap"})]})})]}),J=["Default","TruncateValueTag","WrapValueTag"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"args => <TagGroup {...args}>\n    {groupLabels.map((item: string, i: number) => <Tag key={`${i}-${item}`} value={item} />)}\n  </TagGroup>",...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => <Box width="400px" p="10px" sx={{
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
