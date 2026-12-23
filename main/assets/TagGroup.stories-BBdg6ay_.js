import{j as o,B as l}from"./iframe-C9QLQE5L.js";import{T as n}from"./Tag-CWHWLLUC.js";import{T as i}from"./TagGroup-MfmVMf0m.js";import{T as m}from"./Typography-B5hoEpRd.js";import"./preload-helper-PPVm8Dsz.js";import"./MITooltip-D0DCsrxj.js";import"./ClickAwayListener-C0gPMY3w.js";import"./useForkRef-BIilCzBb.js";import"./getReactElementRef-0m-Gm3O0.js";import"./TransitionGroupContext-BJh_5PW_.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-Ck-AkFC3.js";import"./DefaultPropsProvider-A8ogrnBQ.js";import"./Grow-7_evM6E5.js";import"./useTheme-Cgdm1u5n.js";import"./styled-BWdhoFOS.js";import"./utils-CQsO3Zg1.js";import"./index--0ENwKNM.js";import"./index-D2Gu7Viy.js";import"./useControlled-COL8yX-K.js";import"./resolveComponentProps-DsHmSIGP.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-DtYQHvin.js";import"./Portal-McXH_gHs.js";import"./useSlotProps-DUDHkKCb.js";import"./InfoRounded-xH3aJ4hE.js";import"./createSvgIcon-Deb2KAWD.js";import"./SvgIcon-CEFlps1a.js";import"./ReportRounded-WEnheFrK.js";import"./CheckCircleRounded-DOud2sTD.js";import"./Stack-Cbf5ZVgQ.js";import"./createStack-ChOWg85S.js";import"./useThemeProps-DiAN40b0.js";const g=["Pagamenti","Udienze","Riscossione","Anagrafe","Lorem Ipsum","Dolor","Sit amet","Consectetur"],H={title:"Components/Tag Group",component:i,args:{visibleItems:4}},s=a=>o.jsx(i,{...a,children:g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`))}),t=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"truncate"})]})})]}),p=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"wrap"})]})})]}),J=["Default","TruncateValueTag","WrapValueTag"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"args => <TagGroup {...args}>\n    {groupLabels.map((item: string, i: number) => <Tag key={`${i}-${item}`} value={item} />)}\n  </TagGroup>",...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => <Box width="400px" p="10px" sx={{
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
