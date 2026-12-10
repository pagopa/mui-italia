import{j as e}from"./iframe-DGFkJhfE.js";import{u as s,M as l,T as c,P as d,b as p,c as a}from"./blocks-D3wQnUdE.js";import{O as m}from"./Overview-BUzx4gM9.js";import{S as n,a as o}from"./SubSection-CHaisae2.js";import{M as h,W as x,L as u,a as j}from"./MITable.stories-4LFrjW1J.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DMQEAvjn.js";import"./index-Bzf-WZE-.js";import"./Box-DK12q9J3.js";import"./Typography-CGMt1jxl.js";import"./DefaultPropsProvider-DuIoK-Qf.js";import"./styled-C90VEp9A.js";import"./MIButton-CtfTDGok.js";import"./MISpinner-CX7yvqZD.js";import"./CircularProgress-Bt1oWtdU.js";import"./Skeleton-Vok76fvJ.js";import"./useTheme-qK5_Ekhd.js";import"./Button-BxITLRiG.js";import"./ButtonBase-Cn1hmYqE.js";import"./TransitionGroupContext-DuzFKmJr.js";import"./useForkRef-BExS_xlt.js";import"./MITable-B6MU8g2v.js";import"./MIDivider-DuHv3CMO.js";import"./Divider-naNp1cxG.js";import"./dividerClasses-DDfyb-Gg.js";import"./MIPagination-Co39vW0_.js";import"./MIPaginationSelect-4SvUFGsG.js";import"./MISelect-I8lqUZH2.js";import"./MIChip-BFFyUQls.js";import"./CloseRounded-iMwCDXeR.js";import"./createSvgIcon-sJdNY0zi.js";import"./SvgIcon-Dzg3u5XV.js";import"./Chip-CWYgGkH1.js";import"./FormControl-CFyOYHV4.js";import"./useFormControl-pq1LwJgM.js";import"./isMuiElement-Bh5wcOCW.js";import"./FormHelperText-DZnE2sMK.js";import"./ReportRounded-ByvpRd4p.js";import"./optionStyles-B1X_jexe.js";import"./MenuItem-CBGX06ua.js";import"./ListContext-DzJjkdo1.js";import"./listItemIconClasses-BD9ZMycO.js";import"./listItemTextClasses-BUFp2TWU.js";import"./Select-W22X2OPT.js";import"./FormLabel-hdUwoQ53.js";import"./Menu-c2uYa3O9.js";import"./useSlotProps-B_fieIqS.js";import"./resolveComponentProps-CCj0rqZL.js";import"./isHostComponent-DVu5iVWx.js";import"./Paper-5QjTKmL_.js";import"./Grow-iUc5g5eN.js";import"./utils-CvVM0mJE.js";import"./getReactElementRef-BFnh0O1O.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-YSCLVv_8.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-DFwwq86s.js";import"./Backdrop-D6aQSG3f.js";import"./List-LWpb4qxM.js";import"./useControlled-BhFKEjrk.js";import"./Input-DLiUygjd.js";import"./KeyboardArrowDown-C2JVYCDK.js";import"./visuallyHidden-Dan1xhjv.js";import"./Stack-C2E8yS4Z.js";import"./createStack-BPYB9sG0.js";import"./useThemeProps-DoDxLjjb.js";import"./Pagination-D9wYOxdE.js";import"./IconButton-DV63TlR9.js";function r(t){const i={a:"a",code:"code",p:"p",pre:"pre",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{of:h}),`
`,e.jsx(c,{}),`
`,e.jsx(m,{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"MITable"}),` visualizza dati strutturati in righe e colonne, adattando il layout al
breakpoint: su desktop usa una tabella, mentre su mobile presenta ogni riga come coppie
intestazione/valore. Le colonne possono includere intestazioni ordinabili, con la logica di
ordinamento gestita dal consumatore; sono inoltre disponibili azioni per riga e paginazione
opzionale.`]})}),`
`,e.jsx(n,{title:"Riferimenti",description:"Specifiche usate per l'implementazione del componente.",children:e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(i.p,{children:[`🎨
`,e.jsx(i.a,{href:"https://www.figma.com/design/pvhsJpPGQbEwNLiyP7BOIw/MUI-Italia-Next---Design-System?node-id=1344-42521&m=dev",rel:"nofollow",children:"Desktop"})]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[`🎨
`,e.jsx(i.a,{href:"https://www.figma.com/design/pvhsJpPGQbEwNLiyP7BOIw/MUI-Italia-Next---Design-System?node-id=1359-30426&m=dev",rel:"nofollow",children:"Mobile"})]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[`Source:
`,e.jsx(i.a,{href:"https://github.com/pagopa/mui-italia/blob/main/src/components/MITable/MITable.tsx",rel:"nofollow",children:"MITable.tsx"})]})})]})}),`
`,e.jsxs(n,{title:"Playground",description:"Usa i controlli per attivare il caricamento e mostrare o nascondere la paginazione.",children:[e.jsx(d,{}),e.jsx(p,{})]}),`
`,e.jsxs(n,{title:"Larghezza delle colonne",children:[e.jsxs(i.p,{children:["Su desktop, le colonne non di azione possono impostare ",e.jsx("code",{children:"minWidth"}),` e
`,e.jsx("code",{children:"maxWidth"})," con un numero in pixel o una stringa CSS. Con ",e.jsx("code",{children:"maxWidth"}),`,
il contenuto è limitato a tale larghezza e il testo lungo va a capo anche in assenza di spazi;
i contenuti personalizzati devono consentire il ritorno a capo. La larghezza è riferita al
contenuto, esclusa la spaziatura della cella, ed è usata anche come larghezza preferita della
colonna: la disposizione automatica della tabella può comunque distribuire lo spazio disponibile
tra le colonne. Le larghezze non si applicano al layout mobile a blocchi.`]}),e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-tsx",children:`const columns = [
  { id: 'name', header: 'Nome', maxWidth: 200, renderCell: (row) => row.name },
];
`})})]}),`
`,e.jsxs(n,{title:"Ordinamento e azioni",description:"Le colonne possono essere marcate come ordinabili e ogni riga può esporre azioni custom.",children:[e.jsxs(o,{title:"Intestazioni ordinabili",children:[e.jsxs(i.p,{children:[`Le colonne con sortable attivo mostrano il controllo di ordinamento. La logica di sorting
resta responsabilità del consumatore e può essere gestita tramite la prop `,e.jsx("code",{children:"onSort"}),`
delle colonne.`]}),e.jsxs(i.p,{children:["Se ",e.jsx("code",{children:"sortable"})," è ",e.jsx("code",{children:"true"}),`, l’icona di sorting è mostrata in stato attivo.
Per annunciare la direzione corrente ai lettori di schermo è necessario valorizzare
esplicitamente `,e.jsx("code",{children:"sortDirection"})," con ",e.jsx("code",{children:"asc"})," o ",e.jsx("code",{children:"desc"}),` sulla colonna
attualmente ordinata.`]})]}),e.jsxs(o,{title:"Righe senza azioni",children:[e.jsx(i.p,{children:"Le action di riga sono opzionali."}),e.jsx(a,{of:x})]})]}),`
`,e.jsxs(n,{title:"Caricamento",description:"Usa isLoading durante il caricamento iniziale o l'aggiornamento dei dati.",children:[e.jsxs(i.p,{children:["La prop ",e.jsx("code",{children:"isLoading"})," (predefinita a ",e.jsx("code",{children:"false"}),`) mostra 10 righe skeleton,
indipendentemente da `,e.jsx("code",{children:"rows"}),` e dalla paginazione, tramite il componente interno
`,e.jsx("code",{children:"MITableSkeleton"}),`. Il layout si adatta a desktop e mobile; intestazioni e
paginazione restano visibili. Durante il caricamento non vengono chiamati
`,e.jsx("code",{children:"renderCell"})," e ",e.jsx("code",{children:"getRowId"}),"."]}),e.jsxs(i.p,{children:["La tabella desktop e il contenitore mobile espongono ",e.jsx("code",{children:'aria-busy="true"'}),`,
mentre i placeholder sono nascosti alle tecnologie assistive.
Il nome accessibile resta configurabile tramite `,e.jsx("code",{children:"desktopTableProps"})," e ",e.jsx("code",{children:"mobileTableProps"}),", come nella story seguente."]}),e.jsx(a,{of:u}),e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-tsx",children:`<MITable
  columns={columns}
  rows={rows}
  isLoading={isLoading}
  desktopTableProps={{ 'aria-label': 'Transazioni' }}
  mobileTableProps={{ 'aria-label': 'Transazioni' }}
/>
`})})]}),`
`,e.jsxs(n,{title:"Paginazione",description:"La paginazione è opzionale e integra il componente MIPagination.",children:[e.jsx(o,{title:"Con paginazione",children:e.jsxs(i.p,{children:["Quando è presente la prop ",e.jsx("code",{children:"pagination"}),`, MITable mostra il pager in coda. Il selettore righe per
pagina è opzionale e può essere configurato tramite `,e.jsx("code",{children:"itemsPerPageOptions"}),"."]})}),e.jsxs(o,{title:"Senza paginazione",children:[e.jsxs(i.p,{children:["Se la prop ",e.jsx("code",{children:"pagination"})," non viene passata, la tabella mostra solo intestazioni e righe dati."]}),e.jsx(a,{of:j})]})]}),`
`,e.jsxs(n,{title:"Accessibilità",description:"L’accessibilità finale dipende dalla configurazione di label e azioni fornite dal consumatore.",children:[e.jsx(o,{title:"Props rilevanti",children:e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"rows"}),": array dei dati da mostrare. Ogni elemento viene passato a"," ",`
`,e.jsx("code",{children:"renderCell"}),` delle colonne. Con un array vuoto vengono mostrate solo le
intestazioni, salvo quando `,e.jsx("code",{children:"isLoading"})," è attivo."]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"isLoading"}),`: mostra 10 righe skeleton ed espone lo stato
`,e.jsx("code",{children:"aria-busy"})," sul layout attivo. I placeholder non vengono annunciati."]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"getRowId"}),`: restituisce un identificativo stabile e univoco per riga, usato
come `,e.jsx("code",{children:"key"}),` React e per gli id delle label mobile. Se omessa si usa l’indice, che
è sconsigliato quando le righe possono essere riordinate o paginate.`]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"containerProps"}),`: permette di passare attributi HTML/ARIA al contenitore
esterno del componente (ad esempio `,e.jsx("code",{children:"id"}),", ",e.jsx("code",{children:"className"}),`,
`,e.jsx("code",{children:"aria-labelledby"}),")."]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"desktopTableProps"})," e ",e.jsx("strong",{children:"mobileTableProps"}),`: permettono di
assegnare attributi distinti all’elemento `,e.jsx("code",{children:"table"}),` desktop e all’equivalente
mobile, inclusi i riferimenti per il nome accessibile.`]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"isAction"}),` sulle colonne: i contenuti interattivi delle colonne azione devono
avere un nome accessibile appropriato, specialmente nei casi icon-only.`]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"renderCell"}),` su ciascuna colonna: in layout mobile il contenuto mostrato è
interamente responsabilità del consumatore, inclusi eventuali label testuali o icone
aggiuntive.`]})})]})}),e.jsx(o,{title:"Semantica",children:e.jsxs(i.p,{children:[`In desktop MITable usa elementi nativi table, thead, tbody, tr e td. In mobile il layout è a
blocchi, quindi la comprensione dipende dal contenuto reso in `,e.jsx("code",{children:"renderCell"}),"."]})}),e.jsx(o,{title:"Esempio accessibile",children:e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-tsx",children:`const rows = [{ id: '1', status: 'Completed' }];

<MITable
  columns={[
    {
      id: 'status',
      header: 'Status',
      renderCell: (row) => row.status,
    },
    {
      id: 'actions',
      header: '',
      isAction: true,
      renderCell: (row) => (
        <IconButton aria-label={\`Open row actions for \${row.id}\`}>
          <MoreVertIcon />
        </IconButton>
      ),
    },
  ]}
  getRowId={(row) => row.id}
  rows={rows}
  pagination={{
    count: 10,
    page: 1,
    onChange: () => {},
    itemsPerPageOptions: {
      options: [10, 24, 36],
      limit: 10,
      onLimitChange: () => {},
    },
  }}
/>
`})})})]})]})}function Oe(t={}){const{wrapper:i}={...s(),...t.components};return i?e.jsx(i,{...t,children:e.jsx(r,{...t})}):r(t)}export{Oe as default};
