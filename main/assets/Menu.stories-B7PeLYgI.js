import{r as c,j as n}from"./iframe-D9pxADbJ.js";import{M as a}from"./Menu-MfB3veFs.js";import{B as p}from"./Button-De2W_bVt.js";import{M as t}from"./MenuItem-CCTc3SH3.js";import{L as u}from"./ListItemIcon-Hs7fjPbm.js";import{A as d}from"./AddCircleRounded-Cxi1bYgp.js";import{L as h}from"./ListItemText-DkKv7EWh.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-CzXC1c2t.js";import"./styled-CpHobJMs.js";import"./useSlotProps-COthk46l.js";import"./resolveComponentProps-DROyJwXm.js";import"./isHostComponent-DVu5iVWx.js";import"./useForkRef-C2GSIsxp.js";import"./Paper-B7K8mc10.js";import"./Grow-oXyUkLJj.js";import"./useTheme-psN3S_3B.js";import"./utils-DT1KH41N.js";import"./TransitionGroupContext-CHiUu4h9.js";import"./index-BLjSblg7.js";import"./index-DdBRZq04.js";import"./getReactElementRef-DpAuYUPP.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-ZxweggqD.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-B0VMvwGk.js";import"./Backdrop-BLMpbeB0.js";import"./List-DSdTtAuH.js";import"./ListContext-D-I6D_dd.js";import"./ButtonBase-DAMnZjr2.js";import"./listItemIconClasses-ChCCXFi7.js";import"./listItemTextClasses-Xw9iro6I.js";import"./dividerClasses-B7J4iwZs.js";import"./createSvgIcon-DPQ6_HK5.js";import"./SvgIcon-kvWrHHZO.js";import"./Typography-D8pN5Yip.js";const $={title:"MUI Components/Navigation/Menu",component:a},e=()=>{const[i,s]=c.useState(null),r=!!i,l=m=>{s(m.currentTarget)},o=()=>{s(null)};return n.jsxs(n.Fragment,{children:[n.jsx(p,{variant:"contained",id:"basic-button","aria-controls":r?"basic-menu":void 0,"aria-haspopup":"true","aria-expanded":r?"true":void 0,onClick:l,children:"Action Menu"}),n.jsxs(a,{id:"basic-menu",anchorEl:i,open:r,onClose:o,MenuListProps:{"aria-labelledby":"basic-button"},children:[n.jsx(t,{onClick:o,children:"A very looooong item"}),n.jsx(t,{onClick:o,children:"A normal one"}),n.jsx(t,{onClick:o,children:"Short"}),n.jsxs(t,{onClick:o,children:[n.jsx(u,{children:n.jsx(d,{fontSize:"inherit"})}),n.jsx(h,{children:"With icon"})]})]})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const nn=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
