import{r as n,j as l,i as z}from"./iframe-n6CvlZUU.js";import{M as c}from"./MIPagination-DuAA6RzV.js";import{S as C}from"./Stack-BO4-rC6y.js";import{T as _}from"./Typography--ap4tru1.js";const R=1280,j={default:[10,24,36],compact:[5,10,20]},x=t=>Number(t),v=(t,o)=>Math.max(1,Math.ceil(t/o)),E={first:"Vai alla prima pagina",last:"Vai all’ultima pagina",next:"Vai alla pagina successiva",previous:"Vai alla pagina precedente"},h=(t,o,e)=>t==="page"?e?`Pagina ${o}`:`Vai alla pagina ${o}`:E[t]??"",w={title:"MI Components/MIPagination",component:c,tags:["!dev"],parameters:{controls:{include:["count","page","showItemsPerPage","itemsPerPagePreset","itemsPerPageLimit"]},chromatic:{viewports:z.filter(t=>t<=R)}},args:{count:110,page:1,showItemsPerPage:!1,itemsPerPagePreset:"default",itemsPerPageLimit:10},argTypes:{count:{control:{type:"number",min:1},description:"Numero totale di pagine.",table:{category:"MIPagination"}},page:{control:{type:"number",min:1},description:"Pagina corrente in modalità controllata.",table:{category:"MIPagination"}},showItemsPerPage:{control:{type:"boolean"},description:"Controllo Storybook: mostra o nasconde il selettore righe per pagina.",table:{category:"Storybook controls"}},itemsPerPagePreset:{options:["default","compact"],control:{type:"radio"},description:"Controllo Storybook: preset opzioni per il selettore righe per pagina.",table:{category:"Storybook controls"}},itemsPerPageLimit:{control:{type:"number",min:1},description:"Controllo Storybook: valore selezionato nel selettore righe per pagina.",table:{category:"Storybook controls"}},onChange:{control:!1,table:{disable:!0}},itemsPerPageOptions:{control:!1,table:{disable:!0}}},render:function({count:o,page:e=1,onChange:s,showItemsPerPage:i,itemsPerPagePreset:g,itemsPerPageLimit:a}){const r=j[g],[m,S]=n.useState(e),[f,I]=n.useState(a);n.useEffect(()=>{S(e)},[e]),n.useEffect(()=>{I(a)},[a]),n.useEffect(()=>{r.includes(f)||I(r[0])},[r,f]);const M=(y,L)=>{S(L),s?.(y,L)};return l.jsx(C,{spacing:2,sx:{width:"100%",maxWidth:720},children:l.jsx(c,{"aria-label":"Paginazione dei risultati",getItemAriaLabel:h,count:o,page:m,onChange:M,itemsPerPageOptions:i?{options:r,limit:f,onLimitChange:y=>I(x(y)),label:"Righe per pagina"}:void 0})})}},p={},u={parameters:{controls:{disable:!0}},render:function(){const[o,e]=n.useState(1);return l.jsx(c,{"aria-label":"Paginazione, esempio predefinito",getItemAriaLabel:h,count:110,page:o,onChange:(s,i)=>e(i)})}},P={parameters:{controls:{disable:!0}},render:function(){const[e,s]=n.useState(2),[i,g]=n.useState(24),a=v(240,i);return n.useEffect(()=>{e>a&&s(a)},[e,a]),l.jsx(c,{"aria-label":"Paginazione, esempio con elementi per pagina",getItemAriaLabel:h,count:a,page:e,onChange:(r,m)=>s(m),itemsPerPageOptions:{limit:i,onLimitChange:r=>g(x(r))}})}},d={parameters:{controls:{disable:!0}},render:function(){const[e,s]=n.useState(4),[i,g]=n.useState(10),a=v(95,i);return n.useEffect(()=>{e>a&&s(a)},[e,a]),l.jsx(c,{"aria-label":"Paginazione, esempio compatto",getItemAriaLabel:h,count:a,page:e,onChange:(r,m)=>s(m),itemsPerPageOptions:{options:[5,10,20],limit:i,onLimitChange:r=>g(x(r)),label:"Righe per pagina"}})}},b={parameters:{controls:{disable:!0},docs:{description:{story:"Su viewport piccoli il componente mostra solo pagina selezionata e pulsanti di navigazione precedente/successiva."}}},render:function(){const[o,e]=n.useState(5);return l.jsxs(C,{spacing:1.5,sx:{width:"100%",maxWidth:400},children:[l.jsx(_,{variant:"body2",color:"text.secondary",children:"Verifica questa story anche su viewport mobile in Chromatic."}),l.jsx(c,{"aria-label":"Paginazione, esempio su mobile",getItemAriaLabel:h,count:10,page:o,onChange:(s,i)=>e(i)})]})}},k=["Playground","Default","WithItemsPerPage","CompactItemsPerPage","MobileBehavior"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function RenderDefault() {
    const [page, setPage] = useState(1);
    return <MIPagination aria-label="Paginazione, esempio predefinito" getItemAriaLabel={getItemAriaLabel} count={110} page={page} onChange={(_, nextPage) => setPage(nextPage)} />;
  }
}`,...u.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function RenderWithItemsPerPage() {
    const totalItems = 240;
    const [page, setPage] = useState(2);
    const [limit, setLimit] = useState(24);
    const totalPages = getTotalPages(totalItems, limit);
    useEffect(() => {
      if (page > totalPages) {
        setPage(totalPages);
      }
    }, [page, totalPages]);
    return <MIPagination aria-label="Paginazione, esempio con elementi per pagina" getItemAriaLabel={getItemAriaLabel} count={totalPages} page={page} onChange={(_, nextPage) => setPage(nextPage)} itemsPerPageOptions={{
      limit,
      onLimitChange: nextLimit => setLimit(normalizeLimit(nextLimit))
    }} />;
  }
}`,...P.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function RenderCompactItemsPerPage() {
    const totalItems = 95;
    const [page, setPage] = useState(4);
    const [limit, setLimit] = useState(10);
    const totalPages = getTotalPages(totalItems, limit);
    useEffect(() => {
      if (page > totalPages) {
        setPage(totalPages);
      }
    }, [page, totalPages]);
    return <MIPagination aria-label="Paginazione, esempio compatto" getItemAriaLabel={getItemAriaLabel} count={totalPages} page={page} onChange={(_, nextPage) => setPage(nextPage)} itemsPerPageOptions={{
      options: [5, 10, 20],
      limit,
      onLimitChange: nextLimit => setLimit(normalizeLimit(nextLimit)),
      label: 'Righe per pagina'
    }} />;
  }
}`,...d.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: 'Su viewport piccoli il componente mostra solo pagina selezionata e pulsanti di navigazione precedente/successiva.'
      }
    }
  },
  render: function RenderMobileBehavior() {
    const [page, setPage] = useState(5);
    return <Stack spacing={1.5} sx={{
      width: '100%',
      maxWidth: 400
    }}>
        <Typography variant="body2" color="text.secondary">
          Verifica questa story anche su viewport mobile in Chromatic.
        </Typography>

        <MIPagination aria-label="Paginazione, esempio su mobile" getItemAriaLabel={getItemAriaLabel} count={10} page={page} onChange={(_, nextPage) => setPage(nextPage)} />
      </Stack>;
  }
}`,...b.parameters?.docs?.source}}};const V=Object.freeze(Object.defineProperty({__proto__:null,CompactItemsPerPage:d,Default:u,MobileBehavior:b,Playground:p,WithItemsPerPage:P,__namedExportsOrder:k,default:w},Symbol.toStringTag,{value:"Module"}));export{d as C,u as D,V as M,P as W,b as a};
