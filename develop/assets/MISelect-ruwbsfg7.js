import{j as e}from"./iframe-BREf07pz.js";import{u as t,M as s,T as c,P as d,b as p,c as o}from"./blocks-BxS3dxAd.js";import{O as u}from"./Overview-BNiVr2xD.js";import{S as i,a as l}from"./SubSection-jSKqRgNP.js";import{M as m,S as h,W as x,a as j,b as g,C as b,c as v,E as z}from"./MISelect.stories-C6gQVPSG.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DYptoobN.js";import"./index-DxJoronK.js";import"./Box-BdEqbWf3.js";import"./Typography-ByVHoKa1.js";import"./DefaultPropsProvider-DL85ws2r.js";import"./styled-BJT9i4lO.js";import"./MISelect-CLLtWDP_.js";import"./MIChip-DbfSHHR-.js";import"./useTheme-BODp77i7.js";import"./CloseRounded-DSHObzRp.js";import"./createSvgIcon-BGQPvW-e.js";import"./SvgIcon-KTN8Im1E.js";import"./Chip-CRTXj5-U.js";import"./useForkRef-B_dpxx_m.js";import"./ButtonBase-DQS_DJDX.js";import"./TransitionGroupContext-BW8753zm.js";import"./FormControl-MIYZSyyH.js";import"./useFormControl-D5B_zJlq.js";import"./isMuiElement-BCRDfb_p.js";import"./FormHelperText-IBCdM7Bf.js";import"./ReportRounded-kKqym1jC.js";import"./optionStyles-B1X_jexe.js";import"./MenuItem-C37uzYtl.js";import"./ListContext-DUjb4k6d.js";import"./listItemIconClasses-D_5fUxEb.js";import"./listItemTextClasses-By3jVbbt.js";import"./dividerClasses-fpm-JacN.js";import"./Select-BWiWfudl.js";import"./FormLabel-BLPlRtj9.js";import"./Menu-C6XYNdVb.js";import"./useSlotProps-B0MCQr5s.js";import"./resolveComponentProps-BaBaifk8.js";import"./isHostComponent-DVu5iVWx.js";import"./Paper-BzWCNvLI.js";import"./Grow-g9xJaVR7.js";import"./utils-DDXo3WAg.js";import"./getReactElementRef-U0aIA1n4.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-ppf0H6R6.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-CA7KrbmT.js";import"./Backdrop-CHH5-f-U.js";import"./List-BEMthn6l.js";import"./useControlled-CZizp924.js";import"./Input-vTcUeeMb.js";import"./KeyboardArrowDown-HgOT922d.js";import"./MISingleDropdownItem-uQu9HzOu.js";import"./LocationOn-2WhHXuiv.js";import"./Stack-C8PmSZTW.js";import"./createStack-ClEncYh_.js";import"./useThemeProps-DVGNsU04.js";import"./InputAdornment-BOrJ1gUK.js";import"./AccountBalance-Ckv3zmp4.js";import"./visuallyHidden-Dan1xhjv.js";function a(r){const n={a:"a",code:"code",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...t(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{of:m}),`
`,e.jsx(c,{}),`
`,e.jsxs(u,{children:[e.jsxs(n.p,{children:[e.jsx("strong",{children:"MISelect"}),` è il wrapper del componente Select di MUI usato nel design system MUI
Italia. Include MIFormControl e InputLabel, mantiene il comportamento funzionale del Select MUI e
applica personalizzazioni visive su bordo e icona, con gestione dedicata degli stati focus ed
errore.`]}),e.jsx("br",{}),e.jsx(n.p,{children:e.jsx(n.strong,{children:"Link utili"})}),e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["🎨 ",e.jsx(n.a,{href:"https://www.figma.com/design/pvhsJpPGQbEwNLiyP7BOIw/MUI-Italia-Next---Design-System?node-id=602-7181&p=f&m=dev",rel:"nofollow",children:"Figma"})]}),`
`,e.jsxs(n.li,{children:["💻 ",e.jsx(n.a,{href:"https://github.com/pagopa/mui-italia/blob/develop/src/components/MISelect/MISelect.tsx",rel:"nofollow",children:"GitHub"})]}),`
`]})]}),`
`,e.jsxs(i,{title:"Playground",description:"Usa i controlli per modificare i parametri principali del componente e verificare il risultato live.",children:[e.jsx(d,{}),e.jsx(p,{})]}),`
`,e.jsx(i,{title:"Stati",description:"Panoramica degli stati più comuni del componente: default, errore, disabilitato e sola lettura.",children:e.jsx(o,{of:h})}),`
`,e.jsx(i,{title:"Icona contestuale",description:"Icona decorativa a sinistra tramite la prop startAdornment di MUI Select, negli stati default ed errore.",children:e.jsx(o,{of:x})}),`
`,e.jsxs(i,{title:"Larghezza",description:"MISelect non ha una larghezza fissa e segue il suo contenitore.",children:[e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(n.p,{children:["Con ",e.jsx("code",{children:"fullWidth"})," il campo occupa tutto lo spazio disponibile."]})}),e.jsx("li",{children:e.jsxs(n.p,{children:["Senza ",e.jsx("code",{children:"fullWidth"}),`, in un contenitore a blocco, il campo è largo almeno 272px, o
tutto lo spazio disponibile se è meno: a 320px di larghezza (zoom al 400%) non esce dal
contenitore. In uno `,e.jsx("code",{children:"Stack"}),` verticale si allarga a tutto lo spazio, come il
TextField di MUI.`]})}),e.jsx("li",{children:e.jsxs(n.p,{children:["Per una larghezza precisa, metti il campo con ",e.jsx("code",{children:"fullWidth"}),` in un contenitore della
larghezza voluta, non impostare `,e.jsx("code",{children:"width"})," con ",e.jsx("code",{children:"sx"}),": ",e.jsx("code",{children:"sx"}),` agisce
sul Select interno e la label e il testo di aiuto non lo seguirebbero.`]})}),e.jsx("li",{children:"Il menu è largo almeno quanto il campo; le opzioni lunghe vanno a capo."})]}),e.jsx(o,{of:j})]}),`
`,e.jsx(i,{title:"Modalità di selezione",description:"MISelect supporta selezione singola e multipla tramite la prop multiple. In modalità multipla, i valori selezionati vengono mostrati automaticamente come MIChip.",children:e.jsx(o,{of:g})}),`
`,e.jsxs(i,{title:"Opzioni personalizzate",description:"La prop options fornisce i dati delle opzioni. Senza renderOptions, ogni opzione viene renderizzata con MISelectItem.",children:[e.jsx(o,{of:b}),e.jsxs(l,{title:"Selezione multipla con MISingleDropdownItem",children:[e.jsxs(n.p,{children:["Apri il menu per selezionare uno o più enti. La prop ",e.jsx("code",{children:"renderOptions"}),` usa
`,e.jsx("code",{children:"MISingleDropdownItem"})," per visualizzare ciascuna opzione."]}),e.jsx(o,{of:v})]})]}),`
`,e.jsxs(i,{title:"Accessibilità",description:"MISelect associa automaticamente la label al campo e mantiene la semantica combobox/listbox di MUI Select.",children:[e.jsx(l,{title:"Props rilevanti",children:e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("strong",{children:"label"}),` (obbligatoria): viene mostrata come InputLabel e associata
automaticamente al campo. Puoi usare `,e.jsx("strong",{children:"labelId"}),` per fornire un ID
personalizzato alla label.`]})}),e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("strong",{children:"name"})," e ",e.jsx("strong",{children:"required"}),`: vengono inoltrate all'input nativo
interno e supportano integrazione con form e validazione. Con `,e.jsx("code",{children:"required"}),` il
campo letto dallo screen reader (il combobox) ha `,e.jsx("code",{children:'aria-required="true"'}),"."]})}),e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("strong",{children:"error"}),`: abilita lo stato di errore. Il combobox ha
`,e.jsx("code",{children:'aria-invalid="true"'})," con l'errore e ",e.jsx("code",{children:'aria-invalid="false"'})," senza."]})}),e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("strong",{children:"helperText"}),`: testo o contenuto React di supporto, renderizzato da
MISelect tramite MIFormHelperText dentro MIFormControl. È associato automaticamente
al campo tramite aria-describedby e ne eredita gli stati error e disabled.
Quando `,e.jsx("code",{children:"error"}),` è attivo, MISelect antepone un'icona decorativa al contenuto.
Gli eventuali riferimenti aria-describedby esterni vengono mantenuti.`]})}),e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("strong",{children:"readOnly"})," e ",e.jsx("strong",{children:"disabled"}),`: impediscono apertura/interazione del
menu secondo il comportamento verificato dai test.`]})}),e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("strong",{children:"renderValue"}),`: consente di personalizzare la visualizzazione. In modalità
multipla, MISelect mostra per impostazione predefinita i valori selezionati come
`,e.jsx("strong",{children:"MIChip"})," rimovibili."]})}),e.jsxs("li",{children:[e.jsxs(n.p,{children:[e.jsx("strong",{children:"getChipDeleteAriaLabel"}),`: permette di fornire un nome accessibile localizzato
per il controllo che rimuove ciascun chip (senza, il nome è «Delete», in inglese). Riceve
l'opzione intera (`,e.jsx("code",{children:"(option: MISelectOption) => string"}),`), non solo la label:
se la label contiene markup, ricava il testo dai tuoi dati usando `,e.jsx("code",{children:"option.value"}),"."]}),e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:"getChipDeleteAriaLabel={(option) => `Rimuovi ${organizations[option.value].name}`}\n"})})]})]})}),e.jsx(l,{title:"Prop non disponibili",children:e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("strong",{children:"native"}),`: non è esposta. MISelect resta su implementazione non nativa con menu
MUI.`]})}),e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("strong",{children:"MenuProps"}),": non è esposta nelle props pubbliche del wrapper."]})}),e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("strong",{children:"variant"})," e ",e.jsx("strong",{children:"size"}),`: non sono configurabili via API pubblica del
componente.`]})})]})}),e.jsxs(l,{title:"Errori e validazione",children:[e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(n.p,{children:[`Mostra l'errore dopo l'interazione, non al caricamento della pagina: quando il menu si chiude
senza una scelta (Esc o clic fuori) o all'invio del modulo. Fino ad allora non passare
`,e.jsx("code",{children:"error"}),": il combobox ha ",e.jsx("code",{children:'aria-invalid="false"'}),` e non viene letto come
non valido.`]})}),e.jsx("li",{children:e.jsxs(n.p,{children:["Passa il messaggio con ",e.jsx("code",{children:"helperText"}),` solo quando c'è l'errore: è collegato al campo
con `,e.jsx("code",{children:"aria-describedby"}),"."]})}),e.jsx("li",{children:e.jsx(n.p,{children:`Chiuso il menu, il focus torna sul campo, che viene letto con il messaggio di errore: non
serve un annuncio in una live region. All'invio del modulo, porta il focus sul primo campo in
errore.`})})]}),e.jsx(o,{of:z}),e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`const [value, setValue] = useState('');
const [touched, setTouched] = useState(false);
// onChange arriva prima di onClose quando si sceglie un'opzione
const valueRef = useRef('');
const error = touched && value === '';

<MISelect
  required
  label="Stato della notifica"
  options={options}
  value={value}
  error={error}
  helperText={error ? 'Scegli uno stato' : undefined}
  onChange={(event) => {
    valueRef.current = event.target.value as string;
    setValue(valueRef.current);
  }}
  onClose={() => setTouched(valueRef.current === '')}
/>;
`})})]}),e.jsxs(l,{title:"Focus da tastiera",children:[e.jsx(n.p,{children:`Lo stato di focus è visibile: il bordo e l'icona passano a una colorazione dedicata quando il
componente riceve focus. Dai test risulta inoltre che il menu può essere aperto da tastiera con
ArrowDown, ArrowUp, Enter e Space.`}),e.jsx("br",{}),e.jsxs(n.p,{children:[`Nel menu, l'opzione con il focus da tastiera ha un bordo blu di 2px (contrasto di almeno 3:1), sia
con le opzioni predefinite (MISelectItem) sia con MISingleDropdownItem. Lo sfondo da solo non
basta: è troppo chiaro. Se con `,e.jsx("code",{children:"renderOptions"})," usi un ",e.jsx("code",{children:"MenuItem"}),` di MUI,
aggiungi lo stesso indicatore sulla classe `,e.jsx("code",{children:".Mui-focusVisible"}),`, oppure usa MISelectItem
o MISingleDropdownItem.`]})]}),e.jsx(l,{title:"Esempio accessibile",children:e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<MISelect
  fullWidth
  label="Città"
  name="city"
  value={city}
  required
  error={hasError}
  onChange={handleCityChange}
  helperText={hasError ? 'Seleziona una città valida' : 'Campo obbligatorio'}
  options={[
    { value: 'rome', label: 'Roma' },
    { value: 'milan', label: 'Milano' },
  ]}
/>
`})})}),e.jsxs(l,{title:"Opzioni con icona",children:[e.jsxs(n.p,{children:["Le opzioni sono dati passati a ",e.jsx("strong",{children:"options"}),`. La proprieta opzionale
`,e.jsx("strong",{children:"startIcon"}),` consente di associare un'icona a un singolo elemento o di ripeterla su
più elementi.`]}),e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<MISelect
  label="Indirizzo"
  value={value}
  onChange={handleChange}
  options={addresses.map((address) => ({
    value: address.id,
    label: address.label,
    startIcon: <LocationOnIcon />,
  }))}
/>
`})})]})]}),`
`,e.jsxs(i,{title:"Note per gli sviluppatori",description:"L'API usa dati invece di children JSX per definire le opzioni.",children:[e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("strong",{children:"sx"}),` personalizza il Select interno, non MIFormControl o la label.
Supporta oggetti di stile, callback del tema e array secondo l'API MUI.`]})}),e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("strong",{children:"defaultValue"}),` imposta il valore iniziale della selezione non controllata:
un singolo valore oppure un array quando `,e.jsx("code",{children:"multiple"})," è attivo."]})}),e.jsx("li",{children:e.jsxs(n.p,{children:["Con ",e.jsxs("code",{children:["label=",null]}),` non viene renderizzata una InputLabel. Usa
`,e.jsx("code",{children:"labelId"}),` per associarlo a una label esterna, oppure fornisci un nome accessibile
tramite `,e.jsx("code",{children:"inputProps['aria-label']"}),"."]})}),e.jsx("li",{children:e.jsxs(n.p,{children:["Usa ",e.jsx("strong",{children:"helperText"}),` per fornire messaggi di supporto o di errore localizzati,
anche con icone o altro contenuto React. Non serve comporre MIFormHelperText esternamente
o assegnare manualmente un ID al messaggio. In assenza di contenuto, non viene aggiunto
un elemento di supporto.`]})}),e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("strong",{children:"options"}),` è obbligatoria e accetta un array readonly di
`,e.jsx("strong",{children:"MISelectOption"}),`: value (string o number univoco), label (ReactNode),
disabled e startIcon opzionali. Le label possono essere tradotte dal consumatore.`]})}),e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("strong",{children:"renderOptions(option)"}),` è facoltativa e restituisce un elemento React per
ciascuna opzione. La chiave viene assegnata da MISelect usando option.value.
Passa value e disabled all'elemento restituito e usa option.label come contenuto.
Se usi un componente
personalizzato, deve inoltrare ref, props ARIA ed event handler di MUI al MenuItem
sottostante. Non restituire fragment o wrapper intorno alle opzioni.`]})}),e.jsx("li",{children:e.jsx(n.p,{children:`Il valore selezionato e i chip usano option.label, mentre getChipDeleteAriaLabel riceve
l'opzione intera in selezione multipla,
indipendentemente dal markup restituito da renderOptions. renderValue mantiene la
precedenza per personalizzare i valori selezionati.`})}),e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("strong",{children:"Migrazione:"}),` children non è più supportata. Sostituisci i figli MISelectItem
con oggetti in options e usa renderOptions solo quando serve un componente diverso.`]})}),e.jsxs("li",{children:[e.jsxs(n.p,{children:[e.jsx("strong",{children:"Migrazione dalle 2.9.0-RC:"})," ",e.jsx("code",{children:"getChipDeleteAriaLabel"}),` riceve
l'opzione invece della label. Se la label è un testo:`]}),e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:"// prima\ngetChipDeleteAriaLabel={(label) => `Rimuovi ${label}`}\n// ora\ngetChipDeleteAriaLabel={(option) => `Rimuovi ${option.label}`}\n"})})]})]}),e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { MenuItem } from '@mui/material';
import { MISelect, type MISelectOption } from '@pagopa/mui-italia';

const options: Array<MISelectOption> = [
  { value: 'available', label: 'Disponibile' },
  { value: 'unavailable', label: 'Non disponibile', disabled: true },
];

<MISelect
  label="Disponibilità"
  options={options}
  value={value}
  onChange={handleChange}
  renderOptions={(option) => (
    <MenuItem value={option.value} disabled={option.disabled}>
      {option.label}
    </MenuItem>
  )}
/>;
`})})]}),`
`,e.jsxs(i,{title:"Note per i designer",description:"Gli esempi esistenti mantengono MISelectItem come opzione predefinita; la story Opzioni personalizzate mostra la sostituzione con MenuItem MUI.",children:[e.jsx(n.p,{children:`Le icone restano configurabili nei dati tramite startIcon. renderOptions controlla l'aspetto delle
opzioni nel menu, mentre renderValue controlla il contenuto del campo selezionato.`}),e.jsxs("ul",{children:[e.jsx("li",{children:"Il campo è alto 48px, come nel componente Select del Figma."}),e.jsx("li",{children:e.jsx(n.p,{children:`La freccia ha il colore del testo; diventa blu (primary) quando il campo è aperto, ha il focus
o è in errore.`})}),e.jsx("li",{children:e.jsx(n.p,{children:`In errore diventano rossi solo il bordo e il messaggio: l'etichetta e il valore mantengono i
loro colori. L'errore resta riconoscibile non solo dal colore, grazie al messaggio con
l'icona.`})})]})]})]})}function ye(r={}){const{wrapper:n}={...t(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(a,{...r})}):a(r)}export{ye as default};
