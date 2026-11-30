import{r as c,j as n}from"./iframe-VnlSrvq-.js";import{M as a}from"./Menu-cpUXpqIy.js";import{B as p}from"./Button-CsFprjpy.js";import{M as t}from"./MenuItem-DjKqSeBE.js";import{L as u}from"./ListItemIcon-BOn6DgYk.js";import{A as d}from"./AddCircleRounded-BvOuU8PU.js";import{L as h}from"./ListItemText-B0Vih5JU.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-iAkn49De.js";import"./styled-Xbfdm94r.js";import"./useSlotProps-CicujNDF.js";import"./resolveComponentProps-KkY68Bzj.js";import"./isHostComponent-DVu5iVWx.js";import"./useForkRef-CvZZpyha.js";import"./Paper-CDWR4jNU.js";import"./Grow-CNasw1m8.js";import"./useTheme-D2po3ChE.js";import"./utils-ClcWNZ2x.js";import"./TransitionGroupContext-EFK55Jy4.js";import"./index-CRGqJ3_K.js";import"./index-DGr2SMnO.js";import"./getReactElementRef-DkQ_LtjG.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-Cyk5iz2Q.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-D-QLoOF7.js";import"./Backdrop-C4f4d5ZP.js";import"./List-Caxd1d7J.js";import"./ListContext-B1oxVSX7.js";import"./ButtonBase-BtgNYsMX.js";import"./listItemIconClasses-DbrKZ7_Q.js";import"./listItemTextClasses-Cc3n9dWx.js";import"./dividerClasses-D4n2gsOs.js";import"./createSvgIcon-DvTtrJOO.js";import"./SvgIcon-1WF6xLnN.js";import"./Typography-BDT2ukpo.js";const $={title:"MUI Components/Navigation/Menu",component:a},e=()=>{const[i,s]=c.useState(null),r=!!i,l=m=>{s(m.currentTarget)},o=()=>{s(null)};return n.jsxs(n.Fragment,{children:[n.jsx(p,{variant:"contained",id:"basic-button","aria-controls":r?"basic-menu":void 0,"aria-haspopup":"true","aria-expanded":r?"true":void 0,onClick:l,children:"Action Menu"}),n.jsxs(a,{id:"basic-menu",anchorEl:i,open:r,onClose:o,MenuListProps:{"aria-labelledby":"basic-button"},children:[n.jsx(t,{onClick:o,children:"A very looooong item"}),n.jsx(t,{onClick:o,children:"A normal one"}),n.jsx(t,{onClick:o,children:"Short"}),n.jsxs(t,{onClick:o,children:[n.jsx(u,{children:n.jsx(d,{fontSize:"inherit"})}),n.jsx(h,{children:"With icon"})]})]})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const nn=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
