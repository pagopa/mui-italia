import{r as c,j as n}from"./iframe-BREf07pz.js";import{M as a}from"./Menu-C6XYNdVb.js";import{B as p}from"./Button-CuJo2TTm.js";import{M as t}from"./MenuItem-C37uzYtl.js";import{L as u}from"./ListItemIcon-DrT93M4Q.js";import{A as d}from"./AddCircleRounded-BWFGIs1y.js";import{L as h}from"./ListItemText-ajTc2gnO.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-DL85ws2r.js";import"./styled-BJT9i4lO.js";import"./useSlotProps-B0MCQr5s.js";import"./resolveComponentProps-BaBaifk8.js";import"./isHostComponent-DVu5iVWx.js";import"./useForkRef-B_dpxx_m.js";import"./Paper-BzWCNvLI.js";import"./Grow-g9xJaVR7.js";import"./useTheme-BODp77i7.js";import"./utils-DDXo3WAg.js";import"./TransitionGroupContext-BW8753zm.js";import"./index-DYptoobN.js";import"./index-DxJoronK.js";import"./getReactElementRef-U0aIA1n4.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-ppf0H6R6.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-CA7KrbmT.js";import"./Backdrop-CHH5-f-U.js";import"./List-BEMthn6l.js";import"./ListContext-DUjb4k6d.js";import"./ButtonBase-DQS_DJDX.js";import"./listItemIconClasses-D_5fUxEb.js";import"./listItemTextClasses-By3jVbbt.js";import"./dividerClasses-fpm-JacN.js";import"./createSvgIcon-BGQPvW-e.js";import"./SvgIcon-KTN8Im1E.js";import"./Typography-ByVHoKa1.js";const $={title:"MUI Components/Navigation/Menu",component:a},e=()=>{const[i,s]=c.useState(null),r=!!i,l=m=>{s(m.currentTarget)},o=()=>{s(null)};return n.jsxs(n.Fragment,{children:[n.jsx(p,{variant:"contained",id:"basic-button","aria-controls":r?"basic-menu":void 0,"aria-haspopup":"true","aria-expanded":r?"true":void 0,onClick:l,children:"Action Menu"}),n.jsxs(a,{id:"basic-menu",anchorEl:i,open:r,onClose:o,MenuListProps:{"aria-labelledby":"basic-button"},children:[n.jsx(t,{onClick:o,children:"A very looooong item"}),n.jsx(t,{onClick:o,children:"A normal one"}),n.jsx(t,{onClick:o,children:"Short"}),n.jsxs(t,{onClick:o,children:[n.jsx(u,{children:n.jsx(d,{fontSize:"inherit"})}),n.jsx(h,{children:"With icon"})]})]})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const nn=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
