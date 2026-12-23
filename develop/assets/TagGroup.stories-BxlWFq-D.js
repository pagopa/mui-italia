import{j as o,B as l}from"./iframe-n6CvlZUU.js";import{T as n}from"./Tag-BqiYmJkE.js";import{T as i}from"./TagGroup-Dpu2lZvf.js";import{T as m}from"./Typography--ap4tru1.js";import"./preload-helper-PPVm8Dsz.js";import"./MITooltip-DDSy7RwB.js";import"./ClickAwayListener-Cu5nEGMt.js";import"./useForkRef-DwhitwAw.js";import"./getReactElementRef-BquhVAMD.js";import"./TransitionGroupContext-BC9J4Ky7.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-BGNRP40h.js";import"./DefaultPropsProvider-DBj3H9hO.js";import"./Grow-CrkEFCV3.js";import"./useTheme-DpkdsCyX.js";import"./styled-Cy8jgEn9.js";import"./utils-Ctr4INVZ.js";import"./index-Cmt3vnE5.js";import"./index-DitWAbrC.js";import"./useControlled-Dv7P1dPk.js";import"./resolveComponentProps-VnDI81XX.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-DfoyWOlC.js";import"./Portal-uXP-PwI-.js";import"./useSlotProps-B3VsiTWw.js";import"./InfoRounded-i5zrr3it.js";import"./createSvgIcon-CztBmTj7.js";import"./SvgIcon-cnXBaKr6.js";import"./ReportRounded-CPCF_Izh.js";import"./CheckCircleRounded-OaLQo373.js";import"./Stack-BO4-rC6y.js";import"./createStack-D2gR9O7W.js";import"./useThemeProps-BCrwJpR9.js";const g=["Pagamenti","Udienze","Riscossione","Anagrafe","Lorem Ipsum","Dolor","Sit amet","Consectetur"],H={title:"Components/Tag Group",component:i,args:{visibleItems:4}},s=a=>o.jsx(i,{...a,children:g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`))}),t=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"truncate"})]})})]}),p=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"wrap"})]})})]}),J=["Default","TruncateValueTag","WrapValueTag"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"args => <TagGroup {...args}>\n    {groupLabels.map((item: string, i: number) => <Tag key={`${i}-${item}`} value={item} />)}\n  </TagGroup>",...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => <Box width="400px" p="10px" sx={{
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
