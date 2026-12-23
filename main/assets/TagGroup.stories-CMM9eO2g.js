import{j as o,B as l}from"./iframe-BD5rYopZ.js";import{T as n}from"./Tag-B8gHX64t.js";import{T as i}from"./TagGroup-CgI56Btu.js";import{T as m}from"./Typography-sUEf7kgU.js";import"./preload-helper-PPVm8Dsz.js";import"./MITooltip-DxL4852e.js";import"./ClickAwayListener-C-8RJGK2.js";import"./useForkRef-C6xiNbhx.js";import"./utils-v9eLGMSH.js";import"./TransitionGroupContext-Bd6LeAoe.js";import"./index-2iHzPKxO.js";import"./index-Cw4ek6Zv.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-BUjicmjz.js";import"./DefaultPropsProvider-xkxqmp7p.js";import"./Grow-cLLqFTvf.js";import"./useTheme-BDokK8gC.js";import"./styled-jv3iL8k4.js";import"./useControlled-DBEx0pUi.js";import"./resolveComponentProps-CUsvH1jm.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-Co3iCT9H.js";import"./Portal-B1Z7d0TD.js";import"./useSlotProps-DcA5Jkch.js";import"./InfoRounded-BxHljphr.js";import"./createSvgIcon-B7c3TSV8.js";import"./SvgIcon-CBbjyQPq.js";import"./ReportRounded-nSzzwB8I.js";import"./CheckCircleRounded-BcOyv8E4.js";import"./Stack-Bn7CqEy-.js";import"./createStack-BHPG4mli.js";import"./useThemeProps-QCAPmva2.js";const g=["Pagamenti","Udienze","Riscossione","Anagrafe","Lorem Ipsum","Dolor","Sit amet","Consectetur"],q={title:"Components/Tag Group",component:i,args:{visibleItems:4}},s=a=>o.jsx(i,{...a,children:g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`))}),t=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"truncate"})]})})]}),p=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"wrap"})]})})]}),H=["Default","TruncateValueTag","WrapValueTag"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"args => <TagGroup {...args}>\n    {groupLabels.map((item: string, i: number) => <Tag key={`${i}-${item}`} value={item} />)}\n  </TagGroup>",...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => <Box width="400px" p="10px" sx={{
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
  </Box>`,...p.parameters?.docs?.source}}};export{s as Default,t as TruncateValueTag,p as WrapValueTag,H as __namedExportsOrder,q as default};
