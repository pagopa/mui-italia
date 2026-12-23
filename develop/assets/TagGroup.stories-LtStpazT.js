import{j as o,B as l}from"./iframe-BPY6-S37.js";import{T as n}from"./Tag-p36VlmYA.js";import{T as i}from"./TagGroup-CkuxwSxQ.js";import{T as m}from"./Typography-Bo149GVM.js";import"./preload-helper-PPVm8Dsz.js";import"./MITooltip-BXdrCKAq.js";import"./ClickAwayListener-D83p06kb.js";import"./useForkRef-C8Qp_XOb.js";import"./getReactElementRef-43Gm-YkW.js";import"./TransitionGroupContext-DEiGDx1m.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-BV3ofmrE.js";import"./DefaultPropsProvider-DnlnNX0j.js";import"./Grow-BmJWUKxy.js";import"./useTheme-DH5f4YVv.js";import"./styled-DvBN27HO.js";import"./utils-TY3Oh3Oh.js";import"./index-BXmBLOgw.js";import"./index-Cg3S06nV.js";import"./useControlled-DJBwcjO0.js";import"./resolveComponentProps-CSYTbNUe.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-BfI2eu7x.js";import"./Portal-DmrJIbxE.js";import"./useSlotProps-DKCH7qbE.js";import"./InfoRounded-YWrHRJ5B.js";import"./createSvgIcon-D-vm7bUI.js";import"./SvgIcon-D5LVN1gT.js";import"./ReportRounded-bBCHNl2M.js";import"./CheckCircleRounded-Cnf44DNv.js";import"./Stack-b3jMPiIj.js";import"./createStack-9_X1rFCP.js";import"./useThemeProps-DzA_L_ie.js";const g=["Pagamenti","Udienze","Riscossione","Anagrafe","Lorem Ipsum","Dolor","Sit amet","Consectetur"],H={title:"Components/Tag Group",component:i,args:{visibleItems:4}},s=a=>o.jsx(i,{...a,children:g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`))}),t=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"truncate"})]})})]}),p=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"wrap"})]})})]}),J=["Default","TruncateValueTag","WrapValueTag"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"args => <TagGroup {...args}>\n    {groupLabels.map((item: string, i: number) => <Tag key={`${i}-${item}`} value={item} />)}\n  </TagGroup>",...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => <Box width="400px" p="10px" sx={{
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
