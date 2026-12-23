import{j as o,B as l}from"./iframe-D7RuA6ZW.js";import{T as n}from"./Tag-CH_1FLNd.js";import{T as i}from"./TagGroup-D-3pJ4Yj.js";import{T as m}from"./Typography-CPGotXUI.js";import"./preload-helper-PPVm8Dsz.js";import"./MITooltip-B_ETy3Zd.js";import"./ClickAwayListener-DBs-TCUV.js";import"./useForkRef-BdpTxZGh.js";import"./getReactElementRef-ly4xnINW.js";import"./TransitionGroupContext-Hy1C7ILg.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-CbgLLtAW.js";import"./DefaultPropsProvider-C2gqk_Ig.js";import"./Grow-DxDpsA6B.js";import"./useTheme-C-fkZCYo.js";import"./styled-CPSjko9M.js";import"./utils-B4WTGrDJ.js";import"./index-BbMtYcZg.js";import"./index-DHstggbw.js";import"./useControlled-Cu2sIp7Z.js";import"./resolveComponentProps-C6pRjnQ-.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-DHCWpvcZ.js";import"./Portal-CSF62okI.js";import"./useSlotProps-Dg-zoHB-.js";import"./InfoRounded-B5AI4XJu.js";import"./createSvgIcon-BTc70NhU.js";import"./SvgIcon-dJX_6sgg.js";import"./ReportRounded-0lGMbZdi.js";import"./CheckCircleRounded-DMtN5DbY.js";import"./Stack-B8Y3zaak.js";import"./createStack-xgQjejiI.js";import"./useThemeProps-CNxceYd5.js";const g=["Pagamenti","Udienze","Riscossione","Anagrafe","Lorem Ipsum","Dolor","Sit amet","Consectetur"],H={title:"Components/Tag Group",component:i,args:{visibleItems:4}},s=a=>o.jsx(i,{...a,children:g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`))}),t=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"truncate"})]})})]}),p=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"wrap"})]})})]}),J=["Default","TruncateValueTag","WrapValueTag"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"args => <TagGroup {...args}>\n    {groupLabels.map((item: string, i: number) => <Tag key={`${i}-${item}`} value={item} />)}\n  </TagGroup>",...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => <Box width="400px" p="10px" sx={{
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
