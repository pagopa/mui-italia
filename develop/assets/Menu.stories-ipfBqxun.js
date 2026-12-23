import{r as c,j as n}from"./iframe-BfVVco0E.js";import{M as a}from"./Menu-9iru6kZM.js";import{B as p}from"./Button-BoyhkkML.js";import{M as t}from"./MenuItem-D-aTzYXx.js";import{L as u}from"./ListItemIcon-Cfh6Pc60.js";import{A as d}from"./AddCircleRounded-BIYaHS8w.js";import{L as h}from"./ListItemText-C0g-iatq.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-B0gdtbPP.js";import"./styled-D-t4xGf_.js";import"./useSlotProps-BUg8Wh2O.js";import"./resolveComponentProps-B7H8r6fo.js";import"./isHostComponent-DVu5iVWx.js";import"./useForkRef-CLm3_x1C.js";import"./Paper-Dsbk3YHB.js";import"./Grow-z2jyTdal.js";import"./useTheme-D8zc91wb.js";import"./utils-D3REeY-n.js";import"./TransitionGroupContext-CM8ir5Lc.js";import"./index-DMtZY_7U.js";import"./index-NfYBhYZS.js";import"./getReactElementRef-CZTvjMcS.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-Dlp22WBS.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-RU8mIM6z.js";import"./Backdrop-DPFDqk5u.js";import"./List-BldSKicU.js";import"./ListContext-DAAwZAIB.js";import"./ButtonBase-ChdoeAIi.js";import"./listItemIconClasses-DVzMMcBn.js";import"./listItemTextClasses-79a5FswN.js";import"./dividerClasses-CUY-IwqB.js";import"./createSvgIcon-EVK6DBc7.js";import"./SvgIcon-BhUg7r2U.js";import"./Typography-CJwczME4.js";const $={title:"MUI Components/Navigation/Menu",component:a},e=()=>{const[i,s]=c.useState(null),r=!!i,l=m=>{s(m.currentTarget)},o=()=>{s(null)};return n.jsxs(n.Fragment,{children:[n.jsx(p,{variant:"contained",id:"basic-button","aria-controls":r?"basic-menu":void 0,"aria-haspopup":"true","aria-expanded":r?"true":void 0,onClick:l,children:"Action Menu"}),n.jsxs(a,{id:"basic-menu",anchorEl:i,open:r,onClose:o,MenuListProps:{"aria-labelledby":"basic-button"},children:[n.jsx(t,{onClick:o,children:"A very looooong item"}),n.jsx(t,{onClick:o,children:"A normal one"}),n.jsx(t,{onClick:o,children:"Short"}),n.jsxs(t,{onClick:o,children:[n.jsx(u,{children:n.jsx(d,{fontSize:"inherit"})}),n.jsx(h,{children:"With icon"})]})]})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const nn=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
