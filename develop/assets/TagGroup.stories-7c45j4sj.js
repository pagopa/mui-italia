import{j as o,B as l}from"./iframe-DSElS9NY.js";import{T as n}from"./Tag-_oufPswT.js";import{T as i}from"./TagGroup-BC22JT-x.js";import{T as m}from"./Typography-BySAkSQa.js";import"./preload-helper-PPVm8Dsz.js";import"./MITooltip-DrI8Lzfn.js";import"./ClickAwayListener-BWoV0nhA.js";import"./useForkRef-B_HpscDV.js";import"./getReactElementRef-CJdxqIg5.js";import"./TransitionGroupContext-CfQqSlPr.js";import"./ownerDocument-DW-IO8s5.js";import"./Tooltip-DBKUMUiD.js";import"./DefaultPropsProvider-sqfhFIlA.js";import"./Grow-QdzEBQXd.js";import"./useTheme-WukkgKg6.js";import"./styled-Bpemqx6S.js";import"./utils-D-bSLGZ8.js";import"./index-D8Uh_PBc.js";import"./index-CoWK68lR.js";import"./useControlled-Bb61Oo5M.js";import"./resolveComponentProps-DnoqIGt1.js";import"./isHostComponent-DVu5iVWx.js";import"./Popper-zD2kONNC.js";import"./Portal-C3Ai-bW2.js";import"./useSlotProps-uHJ0uVEU.js";import"./InfoRounded-BAtugOjI.js";import"./createSvgIcon-CbFymTwg.js";import"./SvgIcon-D8YM7K1I.js";import"./ReportRounded-C8aPxn7i.js";import"./CheckCircleRounded-CVLpFStd.js";import"./Stack-BcYMAwXT.js";import"./createStack-ByP207Sy.js";import"./useThemeProps-JsqAWxAr.js";const g=["Pagamenti","Udienze","Riscossione","Anagrafe","Lorem Ipsum","Dolor","Sit amet","Consectetur"],H={title:"Components/Tag Group",component:i,args:{visibleItems:4}},s=a=>o.jsx(i,{...a,children:g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`))}),t=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"truncate"})]})})]}),p=a=>o.jsxs(l,{width:"400px",p:"10px",sx:{border:"1px solid blue",borderRadius:"5px"},children:[o.jsx(m,{variant:"body1",children:"Tags must be in this Box"}),o.jsx("hr",{}),o.jsx(i,{...a,children:o.jsxs(o.Fragment,{children:[g.map((r,e)=>o.jsx(n,{value:r},`${e}-${r}`)),o.jsx(n,{value:"It'saverylonglonglonglonglonglonglonglonglonglonglongvalue",mode:"wrap"})]})})]}),J=["Default","TruncateValueTag","WrapValueTag"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"args => <TagGroup {...args}>\n    {groupLabels.map((item: string, i: number) => <Tag key={`${i}-${item}`} value={item} />)}\n  </TagGroup>",...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => <Box width="400px" p="10px" sx={{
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
