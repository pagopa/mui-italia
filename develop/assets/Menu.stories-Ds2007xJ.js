import{r as c,j as n}from"./iframe-18mgCAb3.js";import{M as a}from"./Menu-CN-I3SUU.js";import{B as p}from"./Button-DVEzB4aR.js";import{M as t}from"./MenuItem-DJE3U1qK.js";import{L as u}from"./ListItemIcon-C59U9iMP.js";import{A as d}from"./AddCircleRounded-xoDJCYqs.js";import{L as h}from"./ListItemText-Dvgzal0f.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-itoBdKzZ.js";import"./styled-LkaxCA4K.js";import"./useSlotProps-B8n-jBvI.js";import"./resolveComponentProps--uUJnIYM.js";import"./isHostComponent-DVu5iVWx.js";import"./useForkRef-CR2utiFE.js";import"./Paper-js-wHNnv.js";import"./Grow-BdTczqDc.js";import"./useTheme-Daa5grhA.js";import"./utils-D0rlmCnL.js";import"./TransitionGroupContext-8W-v9GuN.js";import"./index-CIxvp5jk.js";import"./index-DD6bBjzj.js";import"./getReactElementRef-C0GHrBW4.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-BK8DcxQG.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-C244yIku.js";import"./Backdrop-DAwG6fmk.js";import"./List-DN6HL5lh.js";import"./ListContext-e-f2HM06.js";import"./ButtonBase-bJTeJ2M1.js";import"./listItemIconClasses-Ch_KsOin.js";import"./listItemTextClasses-CtzHWXml.js";import"./dividerClasses-wi51mmS3.js";import"./createSvgIcon-BQq2mmyI.js";import"./SvgIcon-cFZ8E77U.js";import"./Typography-CJbBVUsV.js";const $={title:"MUI Components/Navigation/Menu",component:a},e=()=>{const[i,s]=c.useState(null),r=!!i,l=m=>{s(m.currentTarget)},o=()=>{s(null)};return n.jsxs(n.Fragment,{children:[n.jsx(p,{variant:"contained",id:"basic-button","aria-controls":r?"basic-menu":void 0,"aria-haspopup":"true","aria-expanded":r?"true":void 0,onClick:l,children:"Action Menu"}),n.jsxs(a,{id:"basic-menu",anchorEl:i,open:r,onClose:o,MenuListProps:{"aria-labelledby":"basic-button"},children:[n.jsx(t,{onClick:o,children:"A very looooong item"}),n.jsx(t,{onClick:o,children:"A normal one"}),n.jsx(t,{onClick:o,children:"Short"}),n.jsxs(t,{onClick:o,children:[n.jsx(u,{children:n.jsx(d,{fontSize:"inherit"})}),n.jsx(h,{children:"With icon"})]})]})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const nn=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
