import{r as c,j as n}from"./iframe-DGFkJhfE.js";import{M as a}from"./Menu-c2uYa3O9.js";import{B as p}from"./Button-BxITLRiG.js";import{M as t}from"./MenuItem-CBGX06ua.js";import{L as u}from"./ListItemIcon-BOrYsBoy.js";import{A as d}from"./AddCircleRounded-DKb19pUp.js";import{L as h}from"./ListItemText--BrerETf.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-DuIoK-Qf.js";import"./styled-C90VEp9A.js";import"./useSlotProps-B_fieIqS.js";import"./resolveComponentProps-CCj0rqZL.js";import"./isHostComponent-DVu5iVWx.js";import"./useForkRef-BExS_xlt.js";import"./Paper-5QjTKmL_.js";import"./Grow-iUc5g5eN.js";import"./useTheme-qK5_Ekhd.js";import"./utils-CvVM0mJE.js";import"./TransitionGroupContext-DuzFKmJr.js";import"./index-DMQEAvjn.js";import"./index-Bzf-WZE-.js";import"./getReactElementRef-BFnh0O1O.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-YSCLVv_8.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-DFwwq86s.js";import"./Backdrop-D6aQSG3f.js";import"./List-LWpb4qxM.js";import"./ListContext-DzJjkdo1.js";import"./ButtonBase-Cn1hmYqE.js";import"./listItemIconClasses-BD9ZMycO.js";import"./listItemTextClasses-BUFp2TWU.js";import"./dividerClasses-DDfyb-Gg.js";import"./createSvgIcon-sJdNY0zi.js";import"./SvgIcon-Dzg3u5XV.js";import"./Typography-CGMt1jxl.js";const $={title:"MUI Components/Navigation/Menu",component:a},e=()=>{const[i,s]=c.useState(null),r=!!i,l=m=>{s(m.currentTarget)},o=()=>{s(null)};return n.jsxs(n.Fragment,{children:[n.jsx(p,{variant:"contained",id:"basic-button","aria-controls":r?"basic-menu":void 0,"aria-haspopup":"true","aria-expanded":r?"true":void 0,onClick:l,children:"Action Menu"}),n.jsxs(a,{id:"basic-menu",anchorEl:i,open:r,onClose:o,MenuListProps:{"aria-labelledby":"basic-button"},children:[n.jsx(t,{onClick:o,children:"A very looooong item"}),n.jsx(t,{onClick:o,children:"A normal one"}),n.jsx(t,{onClick:o,children:"Short"}),n.jsxs(t,{onClick:o,children:[n.jsx(u,{children:n.jsx(d,{fontSize:"inherit"})}),n.jsx(h,{children:"With icon"})]})]})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const nn=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
