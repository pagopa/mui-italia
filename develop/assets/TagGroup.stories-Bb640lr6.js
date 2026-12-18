import{j as o,B as l}from"./iframe-Bf4sUc16.js";import{T as n}from"./Tag-Dzd_NpcA.js";import{T as i}from"./TagGroup-BejYhtyK.js";import{T as m}from"./Typography-DwZ4Pd5Q.js";import"./preload-helper-PPVm8Dsz.js";import"./MITooltip--dvFPbdF.js";import"./ClickAwayListener-q1VqLzzk.js";import"./useForkRef-CaYqQnbK.js";import"./getReactElementRef-DjPVIwGM.js";import"./TransitionGroupContext-Rl2pVCQx.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-pu1wALW0.js";import"./DefaultPropsProvider-BV3t2K6a.js";import"./Grow-DRsewDdT.js";import"./useTheme-CecFN-Yk.js";import"./styled-BoBES9fg.js";import"./utils-SQDjWJPv.js";import"./index-DmuiKXgf.js";import"./index-BRMra3D3.js";import"./useControlled-qZXRIMAf.js";import"./resolveComponentProps-D84Y7hCg.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-pcg_T1Av.js";import"./Portal-I9iYHEGI.js";import"./useSlotProps-5-sUZBkY.js";import"./InfoRounded-CwJoFsoY.js";import"./createSvgIcon-QrJ2GZPi.js";import"./SvgIcon-DFqVkfns.js";import"./ReportRounded-Dvn1tOVp.js";import"./CheckCircleRounded-DsowdcqZ.js";import"./Stack-B8ql8dgs.js";import"./createStack-C9YfbZNN.js";import"./useThemeProps-Bo0AhRqs.js";const g=["Pagamenti","Udienze","Riscossione","Anagrafe","Lorem Ipsum","Dolor","Sit amet","Consectetur"],H={title:"Components/Tag Group",component:i,args:{visibleItems:4}},s=a=>o.jsx(i,{...a,children:g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`))}),t=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"truncate"})]})})]}),p=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"wrap"})]})})]}),J=["Default","TruncateValueTag","WrapValueTag"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"args => <TagGroup {...args}>\n    {groupLabels.map((item: string, i: number) => <Tag key={`${i}-${item}`} value={item} />)}\n  </TagGroup>",...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => <Box width="400px" p="10px" sx={{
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
