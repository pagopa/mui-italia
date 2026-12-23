import{r as c,j as n}from"./iframe-D7RuA6ZW.js";import{M as a}from"./Menu-K2rN9ZYg.js";import{B as p}from"./Button-DHn3kzSu.js";import{M as t}from"./MenuItem-8J1ByiDs.js";import{L as u}from"./ListItemIcon-DbhpNxeB.js";import{A as d}from"./AddCircleRounded-CeRwTEG5.js";import{L as h}from"./ListItemText-CRxlcIIP.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-C2gqk_Ig.js";import"./styled-CPSjko9M.js";import"./useSlotProps-Dg-zoHB-.js";import"./resolveComponentProps-C6pRjnQ-.js";import"./isHostComponent-DVu5iVWx.js";import"./useForkRef-BdpTxZGh.js";import"./Paper-DbWvwoXc.js";import"./Grow-DxDpsA6B.js";import"./useTheme-C-fkZCYo.js";import"./utils-B4WTGrDJ.js";import"./TransitionGroupContext-Hy1C7ILg.js";import"./index-BbMtYcZg.js";import"./index-DHstggbw.js";import"./getReactElementRef-ly4xnINW.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-Dbax_5ki.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-CSF62okI.js";import"./Backdrop-BB-uJw-1.js";import"./List-CJlHwRNv.js";import"./ListContext-Uhfk8K0o.js";import"./ButtonBase-Bz-F4ubN.js";import"./listItemIconClasses-BCrj0QhM.js";import"./listItemTextClasses-B9S6zoIy.js";import"./dividerClasses-a91ghN7K.js";import"./createSvgIcon-BTc70NhU.js";import"./SvgIcon-dJX_6sgg.js";import"./Typography-CPGotXUI.js";const $={title:"MUI Components/Navigation/Menu",component:a},e=()=>{const[i,s]=c.useState(null),r=!!i,l=m=>{s(m.currentTarget)},o=()=>{s(null)};return n.jsxs(n.Fragment,{children:[n.jsx(p,{variant:"contained",id:"basic-button","aria-controls":r?"basic-menu":void 0,"aria-haspopup":"true","aria-expanded":r?"true":void 0,onClick:l,children:"Action Menu"}),n.jsxs(a,{id:"basic-menu",anchorEl:i,open:r,onClose:o,MenuListProps:{"aria-labelledby":"basic-button"},children:[n.jsx(t,{onClick:o,children:"A very looooong item"}),n.jsx(t,{onClick:o,children:"A normal one"}),n.jsx(t,{onClick:o,children:"Short"}),n.jsxs(t,{onClick:o,children:[n.jsx(u,{children:n.jsx(d,{fontSize:"inherit"})}),n.jsx(h,{children:"With icon"})]})]})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const nn=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
