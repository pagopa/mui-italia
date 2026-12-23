import{j as o,B as e}from"./iframe-BfVVco0E.js";import{M as a}from"./MISkipLink-B-Q552Id.js";import{T as r}from"./Typography-CJwczME4.js";const i={title:"MI Components/MISkipLink",component:a,parameters:{layout:"fullscreen",controls:{include:["label"]},docs:{story:{inline:!1,height:"280px"}}},args:{label:"Vai al contenuto principale"},argTypes:{label:{control:{type:"text"},table:{type:{summary:"string"}},description:"Testo del link, nella lingua della pagina."}}},n={render:t=>o.jsxs(e,{sx:{p:2},children:[o.jsx(a,{...t}),o.jsx(r,{variant:"body2",sx:{mb:2},children:"Premi Tab: il link compare in alto a sinistra. Premi Invio per spostare il focus sul contenuto principale."}),o.jsx(e,{component:"header",sx:{py:2,borderBottom:1,borderColor:"divider"},children:o.jsx(r,{variant:"h6",component:"p",children:"Nome del prodotto"})}),o.jsx(e,{component:"main",sx:{py:2},children:o.jsx(r,{children:"Contenuto principale della pagina."})})]})},p=["Default"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <Box sx={{
    p: 2
  }}>
      <MISkipLink {...args} />
      <Typography variant="body2" sx={{
      mb: 2
    }}>
        Premi Tab: il link compare in alto a sinistra. Premi Invio per spostare il focus sul
        contenuto principale.
      </Typography>
      <Box component="header" sx={{
      py: 2,
      borderBottom: 1,
      borderColor: 'divider'
    }}>
        <Typography variant="h6" component="p">
          Nome del prodotto
        </Typography>
      </Box>
      <Box component="main" sx={{
      py: 2
    }}>
        <Typography>Contenuto principale della pagina.</Typography>
      </Box>
    </Box>
}`,...n.parameters?.docs?.source}}};const d=Object.freeze(Object.defineProperty({__proto__:null,Default:n,__namedExportsOrder:p,default:i},Symbol.toStringTag,{value:"Module"}));export{d as M};
