import{r as c,j as n}from"./iframe-B9GV8ueC.js";import{M as a}from"./Menu-CxsOro4s.js";import{B as p}from"./Button-B0TobHeC.js";import{M as t}from"./MenuItem-BHmp7lq2.js";import{L as u}from"./ListItemIcon-BpU-rMrr.js";import{A as d}from"./AddCircleRounded-jxkpam9v.js";import{L as h}from"./ListItemText-D_d3GBHs.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-CV7AAJe3.js";import"./styled-B2J4XNrx.js";import"./useSlotProps-BrX57Wlg.js";import"./resolveComponentProps-CGF6_7kf.js";import"./isHostComponent-DVu5iVWx.js";import"./useForkRef-xH13rWgM.js";import"./Paper-DJm3sxGH.js";import"./Grow-DIgH_Uo-.js";import"./useTheme-D586xyEM.js";import"./utils-mmhPF69P.js";import"./TransitionGroupContext-CVtmqAe7.js";import"./index-qxTQ1oBN.js";import"./index-CZYlNZUr.js";import"./getReactElementRef-u9S0zhsh.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-Dmqj9I3_.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-CKozrcaK.js";import"./Backdrop-1VtQ9Qvs.js";import"./List-HTfo0tPX.js";import"./ListContext-n0GsqF9Z.js";import"./ButtonBase-CDePLYeR.js";import"./listItemIconClasses--Ay3wqb7.js";import"./listItemTextClasses-CNADiQTU.js";import"./dividerClasses-fZvF0Fva.js";import"./createSvgIcon-DXOCs4ci.js";import"./SvgIcon-CiL32ipZ.js";import"./Typography-BdFP7rl3.js";const $={title:"MUI Components/Navigation/Menu",component:a},e=()=>{const[i,s]=c.useState(null),r=!!i,l=m=>{s(m.currentTarget)},o=()=>{s(null)};return n.jsxs(n.Fragment,{children:[n.jsx(p,{variant:"contained",id:"basic-button","aria-controls":r?"basic-menu":void 0,"aria-haspopup":"true","aria-expanded":r?"true":void 0,onClick:l,children:"Action Menu"}),n.jsxs(a,{id:"basic-menu",anchorEl:i,open:r,onClose:o,MenuListProps:{"aria-labelledby":"basic-button"},children:[n.jsx(t,{onClick:o,children:"A very looooong item"}),n.jsx(t,{onClick:o,children:"A normal one"}),n.jsx(t,{onClick:o,children:"Short"}),n.jsxs(t,{onClick:o,children:[n.jsx(u,{children:n.jsx(d,{fontSize:"inherit"})}),n.jsx(h,{children:"With icon"})]})]})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const nn=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
