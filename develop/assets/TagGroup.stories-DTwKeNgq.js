import{j as o,B as l}from"./iframe-BREf07pz.js";import{T as n}from"./Tag-TQOedT8G.js";import{T as i}from"./TagGroup-DbGMka_b.js";import{T as m}from"./Typography-ByVHoKa1.js";import"./preload-helper-PPVm8Dsz.js";import"./MITooltip-CSqohgyG.js";import"./ClickAwayListener-DCQG4Lla.js";import"./useForkRef-B_dpxx_m.js";import"./getReactElementRef-U0aIA1n4.js";import"./TransitionGroupContext-BW8753zm.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-CyCd3I-h.js";import"./DefaultPropsProvider-DL85ws2r.js";import"./Grow-g9xJaVR7.js";import"./useTheme-BODp77i7.js";import"./styled-BJT9i4lO.js";import"./utils-DDXo3WAg.js";import"./index-DYptoobN.js";import"./index-DxJoronK.js";import"./useControlled-CZizp924.js";import"./resolveComponentProps-BaBaifk8.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-DoH1oWa6.js";import"./Portal-CA7KrbmT.js";import"./useSlotProps-B0MCQr5s.js";import"./InfoRounded-DPkgSZMs.js";import"./createSvgIcon-BGQPvW-e.js";import"./SvgIcon-KTN8Im1E.js";import"./ReportRounded-kKqym1jC.js";import"./CheckCircleRounded-CvJ6TmOS.js";import"./Stack-C8PmSZTW.js";import"./createStack-ClEncYh_.js";import"./useThemeProps-DVGNsU04.js";const g=["Pagamenti","Udienze","Riscossione","Anagrafe","Lorem Ipsum","Dolor","Sit amet","Consectetur"],H={title:"Components/Tag Group",component:i,args:{visibleItems:4}},s=a=>o.jsx(i,{...a,children:g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`))}),t=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"truncate"})]})})]}),p=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"wrap"})]})})]}),J=["Default","TruncateValueTag","WrapValueTag"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"args => <TagGroup {...args}>\n    {groupLabels.map((item: string, i: number) => <Tag key={`${i}-${item}`} value={item} />)}\n  </TagGroup>",...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => <Box width="400px" p="10px" sx={{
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
