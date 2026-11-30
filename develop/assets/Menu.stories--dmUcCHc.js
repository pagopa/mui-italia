import{r as c,j as n}from"./iframe-DSElS9NY.js";import{M as a}from"./Menu-C5CpxCVX.js";import{B as p}from"./Button-BHLxU3m_.js";import{M as t}from"./MenuItem-CiKQJz6Y.js";import{L as u}from"./ListItemIcon-C7rTjigk.js";import{A as d}from"./AddCircleRounded-DkN8FW2i.js";import{L as h}from"./ListItemText-dYO8DqO4.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-sqfhFIlA.js";import"./styled-Bpemqx6S.js";import"./useSlotProps-uHJ0uVEU.js";import"./resolveComponentProps-DnoqIGt1.js";import"./isHostComponent-DVu5iVWx.js";import"./useForkRef-B_HpscDV.js";import"./Paper-g95FHDKD.js";import"./Grow-QdzEBQXd.js";import"./useTheme-WukkgKg6.js";import"./utils-D-bSLGZ8.js";import"./TransitionGroupContext-CfQqSlPr.js";import"./index-D8Uh_PBc.js";import"./index-CoWK68lR.js";import"./getReactElementRef-CJdxqIg5.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-CPy0DPK_.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-C3Ai-bW2.js";import"./Backdrop-CX8ME0Md.js";import"./List-CCIy7oPc.js";import"./ListContext-uYBNYzbi.js";import"./ButtonBase-SCHAK-eB.js";import"./listItemIconClasses-KwloIc3G.js";import"./listItemTextClasses-BNZ6x975.js";import"./dividerClasses-BsB8rwaW.js";import"./createSvgIcon-CbFymTwg.js";import"./SvgIcon-D8YM7K1I.js";import"./Typography-BySAkSQa.js";const $={title:"MUI Components/Navigation/Menu",component:a},e=()=>{const[i,s]=c.useState(null),r=!!i,l=m=>{s(m.currentTarget)},o=()=>{s(null)};return n.jsxs(n.Fragment,{children:[n.jsx(p,{variant:"contained",id:"basic-button","aria-controls":r?"basic-menu":void 0,"aria-haspopup":"true","aria-expanded":r?"true":void 0,onClick:l,children:"Action Menu"}),n.jsxs(a,{id:"basic-menu",anchorEl:i,open:r,onClose:o,MenuListProps:{"aria-labelledby":"basic-button"},children:[n.jsx(t,{onClick:o,children:"A very looooong item"}),n.jsx(t,{onClick:o,children:"A normal one"}),n.jsx(t,{onClick:o,children:"Short"}),n.jsxs(t,{onClick:o,children:[n.jsx(u,{children:n.jsx(d,{fontSize:"inherit"})}),n.jsx(h,{children:"With icon"})]})]})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const nn=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return <>
      <Button variant="contained" id="basic-button" aria-controls={open ? 'basic-menu' : undefined} aria-haspopup="true" aria-expanded={open ? 'true' : undefined} onClick={handleClick}>
        Action Menu
      </Button>
      <Menu id="basic-menu" anchorEl={anchorEl} open={open} onClose={handleClose} MenuListProps={{
      'aria-labelledby': 'basic-button'
    }}>
        <MenuItem onClick={handleClose}>A very looooong item</MenuItem>
        <MenuItem onClick={handleClose}>A normal one</MenuItem>
        <MenuItem onClick={handleClose}>Short</MenuItem>
        <MenuItem onClick={handleClose}>
          <ListItemIcon>
            <AddCircleRoundedIcon fontSize="inherit" />
          </ListItemIcon>
          <ListItemText>With icon</ListItemText>
        </MenuItem>
      </Menu>
    </>;
}`,...e.parameters?.docs?.source}}};export{e as Default,nn as __namedExportsOrder,$ as default};
