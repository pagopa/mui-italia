import{j as e,i as w,r,B as u}from"./iframe-BVLpe14g.js";import{M as i}from"./MISelect-CPNlDoV0.js";import{M as _}from"./MIChip-ByuvmnKo.js";import{M as L}from"./MISingleDropdownItem-CnJTcc1y.js";import{M as q}from"./MenuItem-m_GlY2nR.js";import{L as U}from"./LocationOn-Djlmj_Uh.js";import{S as y}from"./Stack-CkpI1YJx.js";import{I as H}from"./InputAdornment-BpnRKbvM.js";import{A as E}from"./AccountBalance-BdeMNbJj.js";import{c as F}from"./createSvgIcon-DbsIMFv5.js";import{T as j}from"./Typography-C6sOAg0Q.js";import{v as Z}from"./visuallyHidden-Dan1xhjv.js";const $=F(e.jsx("path",{d:"M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"}),"CheckBoxOutlineBlank"),v=[{value:"1",label:"Option 1"},{value:"2",label:"Option 2"},{value:"3",label:"Option 3"}],d=[{value:"all",label:"Tutti gli stati"},{value:"delivered",label:"Consegnata"},{value:"deposited",label:"Depositata"},{value:"forwarding",label:"In inoltro"}],M=[{value:"direzione-mobilita",label:"Direzione Mobilità",description:"Comune di Milano"},{value:"ufficio-permessi-ztl",label:"Ufficio permessi ZTL - Direzione Mobilità",description:"Ente Parent"},{value:"uo-aoo",label:"UO - AOO",description:"Ente Parent"},{value:"pagopa",label:"PagoPA S.p.A."},{value:"regione-lombardia",label:"Regione Lombardia"}],G={title:"MI Components/MISelect",component:i,tags:["!dev"],parameters:{layout:"centered",controls:{include:["labelText","helperText","selectedValue","selectedValues","multiple","disabled","error","required","name","open"]}},args:{labelText:"Seleziona un valore",helperText:"",selectedValue:"2",selectedValues:["1"],multiple:!1,disabled:!1,error:!1,required:!1,name:"example-select",open:!1},argTypes:{labelText:{control:{type:"text"},description:"Controllo Storybook: testo usato per InputLabel e prop label.",table:{category:"Storybook controls"}},helperText:{control:{type:"text"},description:"Testo di supporto gestito e associato al campo da MISelect.",table:{category:"MISelect"}},selectedValue:{control:{type:"text"},description:"Controllo Storybook: valore selezionato in modalità singola.",if:{arg:"multiple",eq:!1},table:{category:"Storybook controls"}},selectedValues:{control:{type:"object"},description:"Controllo Storybook: valori selezionati in modalità multipla.",if:{arg:"multiple",eq:!0},table:{category:"Storybook controls"}},multiple:{control:{type:"boolean"},description:"Abilita la selezione multipla.",table:{category:"MISelect"}},disabled:{control:{type:"boolean"},description:"Disabilita l interazione del campo.",table:{category:"MISelect"}},error:{control:{type:"boolean"},description:"Abilita lo stato di errore.",table:{category:"MISelect"}},required:{control:{type:"boolean"},description:"Imposta il campo come obbligatorio.",table:{category:"MISelect"}},name:{control:{type:"text"},description:"Nome inoltrato all’input nativo nascosto.",table:{category:"MISelect"}},open:{control:{type:"boolean"},description:"Controlla programmaticamente l apertura del menu.",table:{category:"MISelect"}},onChange:{control:!1,table:{type:{summary:'SelectProps["onChange"]'}}},getChipDeleteAriaLabel:{control:!1,description:"Nome accessibile del pulsante che rimuove ciascun chip. Riceve l’opzione intera, non solo la label.",table:{category:"MISelect",type:{summary:"(option: MISelectOption) => string"}}},options:{control:!1,table:{type:{summary:"ReadonlyArray<MISelectOption>"}}},renderOptions:{control:!1,description:"Personalizza il componente di ogni opzione; il default e MISelectItem."},label:{control:!1},labelId:{control:!1}},render:function(l){const{labelText:s,helperText:o,selectedValue:t,selectedValues:n,multiple:a,disabled:N,error:R,required:k,name:D,open:I}=l,[O,A]=r.useState(t),[T,W]=r.useState(n),[P,z]=r.useState(I);r.useEffect(()=>{A(t)},[t]),r.useEffect(()=>{W(Array.isArray(n)?n:[])},[n]),r.useEffect(()=>{z(I)},[I]);const B=a?Array.isArray(T)?T:[]:Array.isArray(O)?"":O;return e.jsx(i,{fullWidth:!0,options:v,label:s,multiple:a,disabled:N,error:R,required:k,name:D,open:P,onOpen:()=>z(!0),onClose:()=>z(!1),value:B,onChange:V=>{if(a){const C=V.target.value;W(Array.isArray(C)?C:[C]);return}A(V.target.value)},helperText:o})}},p={},m={parameters:{controls:{hideNoControlsWarning:!0},docs:{description:{story:"Panoramica degli stati principali: default, error e disabled."}}},render:()=>e.jsxs(y,{spacing:3,sx:{minWidth:320},children:[e.jsx(i,{fullWidth:!0,options:v,label:"Default",value:"2",onChange:()=>console.log("Default select changed")}),e.jsx(u,{children:e.jsx(i,{fullWidth:!0,options:v,label:"Errore",value:"",onChange:()=>{},error:!0,helperText:"Selezione non valida"})}),e.jsx(i,{fullWidth:!0,options:v,label:"Disabilitato",value:"1",onChange:()=>{},disabled:!0})]})},J=()=>{const[c,l]=r.useState(""),[s,o]=r.useState(!1),t=r.useRef(""),n=s&&c==="";return e.jsx(u,{sx:{width:"100%",maxWidth:480},children:e.jsx(i,{fullWidth:!0,required:!0,label:"Stato della notifica",options:d,value:c,error:n,helperText:n?"Scegli uno stato":void 0,onChange:a=>{t.current=a.target.value,l(t.current)},onClose:()=>o(t.current==="")})})},g={name:"Errore dopo l’interazione",parameters:{layout:"padded",controls:{hideNoControlsWarning:!0},docs:{description:{story:'Campo obbligatorio che mostra l’errore solo dopo l’interazione: apri il menu e chiudilo senza scegliere (Esc o clic fuori). Il combobox ha aria-required="true" e aria-invalid="false" finché l’errore non è mostrato; chiuso il menu, il focus torna sul campo, che viene letto con il messaggio di errore.'}}},render:()=>e.jsx(J,{})},K=()=>{const[c,l]=r.useState(""),[s,o]=r.useState("ufficio-permessi-ztl");return e.jsx(u,{sx:{width:"100%",maxWidth:480,outline:"1px dashed",outlineOffset:4},children:e.jsxs(y,{spacing:3,children:[e.jsx(u,{children:e.jsx(i,{label:"Senza fullWidth",options:d,value:c,onChange:t=>l(t.target.value)})}),e.jsx(i,{fullWidth:!0,label:"Con fullWidth",options:d,value:c,onChange:t=>l(t.target.value)}),e.jsx(i,{fullWidth:!0,label:"Ente",options:M.map(({value:t,label:n})=>({value:t,label:n})),value:s,onChange:t=>o(t.target.value)})]})})},h={name:"Larghezza",parameters:{layout:"padded",controls:{hideNoControlsWarning:!0},chromatic:{viewports:w},docs:{description:{story:"Il bordo tratteggiato è lo spazio disponibile (al massimo 480px). Senza fullWidth, in un contenitore a blocco, il campo è largo almeno 272px, o tutto lo spazio disponibile se è meno; in uno Stack verticale si allarga, come il TextField di MUI. Con fullWidth occupa tutto lo spazio. Il menu è largo almeno quanto il campo e le opzioni lunghe vanno a capo."}}},render:()=>e.jsx(K,{})},S={parameters:{controls:{hideNoControlsWarning:!0},docs:{description:{story:"Confronto tra selezione singola e multipla. In modalità multipla, i valori selezionati vengono mostrati come MIChip."}}},render:function(){const[l,s]=r.useState("delivered"),[o,t]=r.useState(["delivered","deposited"]);return e.jsxs(y,{spacing:3,sx:{minWidth:320},children:[e.jsx(i,{fullWidth:!0,label:"Selezione singola",options:d,value:l,onChange:n=>s(n.target.value)}),e.jsx(i,{fullWidth:!0,label:"Selezione multipla",options:d,multiple:!0,value:o,onChange:n=>t(n.target.value),getChipDeleteAriaLabel:n=>`Rimuovi ${String(n.label)}`})]})}},b={parameters:{controls:{disable:!0},docs:{description:{story:"renderOptions sostituisce MISelectItem con un componente personalizzato. Il componente deve inoltrare ref e props MUI e ricevere value, disabled e il contenuto dell’opzione."}}},render:function(){const[l,s]=r.useState("delivered");return e.jsx(i,{fullWidth:!0,label:"Stato della notifica",options:d,value:l,onChange:o=>s(o.target.value),renderOptions:o=>e.jsxs(q,{value:o.value,disabled:o.disabled,children:[e.jsx(U,{"aria-hidden":"true",fontSize:"small",sx:{mr:1}}),o.label]})})}},f={parameters:{controls:{disable:!0},docs:{description:{story:"Menu multi-selezione di enti composto con MISingleDropdownItem, con contenuti e stati ispirati al riferimento Figma."}}},render:function(){const[l,s]=r.useState(["direzione-mobilita","ufficio-permessi-ztl","uo-aoo"]);return e.jsx(i,{label:"Cerca per erogatore",multiple:!0,options:M,value:l,onChange:o=>{const t=o.target.value;s(Array.isArray(t)?t.map(String):[String(t)])},renderValue:()=>e.jsx(_,{label:l.length===1?"1 ente selezionato":`${l.length} enti selezionati`,deleteIconAriaLabel:"Rimuovi tutti gli enti",onDelete:()=>s([])}),renderOptions:o=>{const t=M.find(a=>a.value===o.value),n=l.includes(String(o.value));return e.jsx(L,{value:o.value,centralSlot:e.jsxs(e.Fragment,{children:[e.jsx(j,{component:"span",variant:"subtitle1",sx:a=>({fontSize:a.typography.pxToRem(14),lineHeight:a.typography.pxToRem(24)}),children:t?.label}),t?.description&&e.jsxs(u,{component:"span",sx:Z,children:["."," "]}),t?.description&&e.jsx(j,{component:"span",variant:"subtitle2",sx:a=>({color:a.palette.text.secondary,fontSize:a.typography.pxToRem(14),lineHeight:a.typography.pxToRem(20)}),children:t.description})]}),leftSlot:e.jsx(u,{component:"span",sx:a=>({alignItems:"center",backgroundColor:a.colors.neutral.grey[50],borderRadius:1,color:a.colors.neutral.grey[300],display:"inline-flex",height:32,justifyContent:"center",width:32}),children:e.jsx(E,{fontSize:"small"})}),rightSlot:n?void 0:e.jsx($,{"aria-hidden":"true",sx:{color:"text.primary"}})})}})}},x={parameters:{controls:{hideNoControlsWarning:!0},docs:{description:{story:"Icona contestuale a sinistra tramite startAdornment, negli stati default ed errore."}}},render:()=>e.jsx(y,{spacing:3,sx:{minWidth:320},children:e.jsx(i,{fullWidth:!0,label:"Ente",options:v,value:"1",onChange:()=>{},startAdornment:e.jsx(H,{position:"start",children:e.jsx(E,{})})})})},Q=["Playground","States","ErrorAfterInteraction","Width","SingleAndMultiple","CustomOptions","WithSingleDropdownItems","WithDecorativeIcon"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      hideNoControlsWarning: true
    },
    docs: {
      description: {
        story: 'Panoramica degli stati principali: default, error e disabled.'
      }
    }
  },
  render: () => <Stack spacing={3} sx={{
    minWidth: 320
  }}>
      <MISelect fullWidth options={BASIC_OPTIONS} label="Default" value="2" onChange={() => console.log('Default select changed')} />

      <Box>
        <MISelect fullWidth options={BASIC_OPTIONS} label="Errore" value="" onChange={() => undefined} error helperText="Selezione non valida" />
      </Box>

      <MISelect fullWidth options={BASIC_OPTIONS} label="Disabilitato" value="1" onChange={() => undefined} disabled />
    </Stack>
}`,...m.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Errore dopo l’interazione',
  parameters: {
    layout: 'padded',
    controls: {
      hideNoControlsWarning: true
    },
    docs: {
      description: {
        story: 'Campo obbligatorio che mostra l’errore solo dopo l’interazione: apri il menu e chiudilo senza scegliere (Esc o clic fuori). Il combobox ha aria-required="true" e aria-invalid="false" finché l’errore non è mostrato; chiuso il menu, il focus torna sul campo, che viene letto con il messaggio di errore.'
      }
    }
  },
  render: () => <ErrorAfterInteractionExample />
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Larghezza',
  parameters: {
    layout: 'padded',
    controls: {
      hideNoControlsWarning: true
    },
    chromatic: {
      viewports: breakpointsChromaticValues
    },
    docs: {
      description: {
        story: 'Il bordo tratteggiato è lo spazio disponibile (al massimo 480px). Senza fullWidth, in un contenitore a blocco, il campo è largo almeno 272px, o tutto lo spazio disponibile se è meno; in uno Stack verticale si allarga, come il TextField di MUI. Con fullWidth occupa tutto lo spazio. Il menu è largo almeno quanto il campo e le opzioni lunghe vanno a capo.'
      }
    }
  },
  render: () => <WidthExample />
}`,...h.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      hideNoControlsWarning: true
    },
    docs: {
      description: {
        story: 'Confronto tra selezione singola e multipla. In modalità multipla, i valori selezionati vengono mostrati come MIChip.'
      }
    }
  },
  render: function RenderSingleAndMultiple() {
    const [singleValue, setSingleValue] = useState<unknown>('delivered');
    const [multipleValue, setMultipleValue] = useState<unknown>(['delivered', 'deposited']);
    return <Stack spacing={3} sx={{
      minWidth: 320
    }}>
        <MISelect fullWidth label="Selezione singola" options={STATUS_OPTIONS} value={singleValue} onChange={event => setSingleValue(event.target.value)} />

        <MISelect fullWidth label="Selezione multipla" options={STATUS_OPTIONS} multiple value={multipleValue} onChange={event => setMultipleValue(event.target.value)}
      // Translated name of each chip's remove button; the default is "Delete"
      getChipDeleteAriaLabel={option => \`Rimuovi \${String(option.label)}\`} />
      </Stack>;
  }
}`,...S.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: 'renderOptions sostituisce MISelectItem con un componente personalizzato. Il componente deve inoltrare ref e props MUI e ricevere value, disabled e il contenuto dell’opzione.'
      }
    }
  },
  render: function RenderCustomOptions() {
    const [value, setValue] = useState<unknown>('delivered');
    return <MISelect fullWidth label="Stato della notifica" options={STATUS_OPTIONS} value={value} onChange={event => setValue(event.target.value)} renderOptions={option => <MenuItem value={option.value} disabled={option.disabled}>
            <LocationOnIcon aria-hidden="true" fontSize="small" sx={{
        mr: 1
      }} />
            {option.label}
          </MenuItem>} />;
  }
}`,...b.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: 'Menu multi-selezione di enti composto con MISingleDropdownItem, con contenuti e stati ispirati al riferimento Figma.'
      }
    }
  },
  render: function RenderWithSingleDropdownItems() {
    const [selectedValues, setSelectedValues] = useState<Array<string>>(['direzione-mobilita', 'ufficio-permessi-ztl', 'uo-aoo']);
    return <MISelect label="Cerca per erogatore" multiple options={ORGANIZATION_OPTIONS} value={selectedValues} onChange={event => {
      const nextValue = event.target.value;
      setSelectedValues(Array.isArray(nextValue) ? nextValue.map(String) : [String(nextValue)]);
    }}
    // A count alone ("3") doesn't say what it counts: the chip says what is selected
    renderValue={() => <MIChip label={selectedValues.length === 1 ? '1 ente selezionato' : \`\${selectedValues.length} enti selezionati\`} deleteIconAriaLabel="Rimuovi tutti gli enti" onDelete={() => setSelectedValues([])} />} renderOptions={option => {
      const organization = ORGANIZATION_OPTIONS.find(item => item.value === option.value);
      const isSelected = selectedValues.includes(String(option.value));
      return <MISingleDropdownItem value={option.value} centralSlot={<>
                  <Typography component="span" variant="subtitle1" sx={theme => ({
          fontSize: theme.typography.pxToRem(14),
          lineHeight: theme.typography.pxToRem(24)
        })}>
                    {organization?.label}
                  </Typography>
                  {organization?.description &&
        // A full stop read only by screen readers separates name and organization:
        // "Direzione Mobilità. Comune di Milano"
        <Box component="span" sx={visuallyHidden}>
                      .{' '}
                    </Box>}
                  {organization?.description && <Typography component="span" variant="subtitle2" sx={theme => ({
          color: theme.palette.text.secondary,
          fontSize: theme.typography.pxToRem(14),
          lineHeight: theme.typography.pxToRem(20)
        })}>
                      {organization.description}
                    </Typography>}
                </>} leftSlot={<Box component="span" sx={theme => ({
        alignItems: 'center',
        backgroundColor: theme.colors.neutral.grey[50],
        borderRadius: 1,
        color: theme.colors.neutral.grey[300],
        display: 'inline-flex',
        height: 32,
        justifyContent: 'center',
        width: 32
      })}>
                  <AccountBalanceIcon fontSize="small" />
                </Box>}
      // Decorative empty box for the unselected options: no form control inside an
      // option (aria-selected already tells screen readers the state)
      rightSlot={isSelected ? undefined : <CheckBoxOutlineBlankIcon aria-hidden="true" sx={{
        color: 'text.primary'
      }} />} />;
    }} />;
  }
}`,...f.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      hideNoControlsWarning: true
    },
    docs: {
      description: {
        story: 'Icona contestuale a sinistra tramite startAdornment, negli stati default ed errore.'
      }
    }
  },
  render: () => <Stack spacing={3} sx={{
    minWidth: 320
  }}>
      <MISelect fullWidth label="Ente" options={BASIC_OPTIONS} value="1" onChange={() => undefined} startAdornment={<InputAdornment position="start">
            <AccountBalanceIcon />
          </InputAdornment>} />
    </Stack>
}`,...x.parameters?.docs?.source}}};const ue=Object.freeze(Object.defineProperty({__proto__:null,CustomOptions:b,ErrorAfterInteraction:g,Playground:p,SingleAndMultiple:S,States:m,Width:h,WithDecorativeIcon:x,WithSingleDropdownItems:f,__namedExportsOrder:Q,default:G},Symbol.toStringTag,{value:"Module"}));export{b as C,g as E,ue as M,m as S,x as W,h as a,S as b,f as c};
