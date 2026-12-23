import{j as e}from"./iframe-D7RuA6ZW.js";import{u as l,M as a,T as c,P as d,b as p,c as r}from"./blocks-B9gpbzqf.js";import{O as m}from"./Overview-OymM6NKk.js";import{S as o,a as n}from"./SubSection-Bl091BbC.js";import{M as h,P as x,a as j,W as u,b}from"./MISwitch.stories-X-79edcF.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BbMtYcZg.js";import"./index-DHstggbw.js";import"./Box-CPbf7wfh.js";import"./Typography-CPGotXUI.js";import"./DefaultPropsProvider-C2gqk_Ig.js";import"./styled-CPSjko9M.js";import"./MISwitch-vh79acuF.js";import"./FormControlLabel-BX9HFRhC.js";import"./useFormControl-CUMqz97n.js";import"./Stack-B8Y3zaak.js";import"./createStack-xgQjejiI.js";import"./useThemeProps-CNxceYd5.js";import"./Report-CE2q24ie.js";import"./createSvgIcon-BTc70NhU.js";import"./SvgIcon-dJX_6sgg.js";import"./Switch-AnIJ8Mfn.js";import"./SwitchBase-CMLpSmT8.js";import"./useControlled-Cu2sIp7Z.js";import"./ButtonBase-Bz-F4ubN.js";import"./TransitionGroupContext-Hy1C7ILg.js";import"./useForkRef-BdpTxZGh.js";function t(s){const i={a:"a",code:"code",p:"p",pre:"pre",...l(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(a,{of:h}),`
`,e.jsx(c,{}),`
`,e.jsxs(m,{children:[e.jsxs(i.p,{children:[e.jsx("strong",{children:"MISwitch"})," è un wrapper del componente MUI ",e.jsx("code",{children:"Switch"}),`, pensato per
richiedere un input booleano all'interno di form. Applica la palette del design system MUI
Italia (grigio/blu) allo stato unchecked/checked e non espone le props di personalizzazione
visiva (`,e.jsx("code",{children:"color"}),", ",e.jsx("code",{children:"size"}),", ",e.jsx("code",{children:"sx"}),", ",e.jsx("code",{children:"className"}),","," ",`
`,e.jsx("code",{children:"style"}),", ",e.jsx("code",{children:"classes"}),", ",e.jsx("code",{children:"focusVisibleClassName"}),`) per mantenere
coerenza con lo stile del design system.`]}),e.jsx("br",{}),e.jsxs(i.p,{children:["Riferimento Figma: ",e.jsx(i.a,{href:"https://www.figma.com/design/pvhsJpPGQbEwNLiyP7BOIw/MUI-Italia-Next---Design-System?node-id=295-1358&p=f&m=dev",rel:"nofollow",children:"MUI Italia Next - Design System"}),"."]})]}),`
`,e.jsxs(o,{title:"Playground",description:"Usa i controlli per modificare i parametri principali del componente e verificare il risultato live.",children:[e.jsx(d,{}),e.jsx(p,{})]}),`
`,e.jsxs(o,{title:"Stati",description:"Panoramica degli stati principali dello switch.",children:[e.jsx(n,{title:"Checked",children:e.jsx(r,{of:x})}),e.jsx(n,{title:"Disabled",children:e.jsx(r,{of:j})})]}),`
`,e.jsx(o,{title:"Con label",description:"Esempio di MISwitch in un form con label.",children:e.jsx(r,{of:u})}),`
`,e.jsx(o,{title:"Con errore",description:"Esempio di MISwitch in un form con label e messaggio di errore, correttamente associato tramite aria-describedby.",children:e.jsx(r,{of:b})}),`
`,e.jsxs(o,{title:"Accessibilità",description:"L'accessibilità finale dipende dalla corretta valorizzazione delle props e dall'associazione tra switch, label e messaggi di errore.",children:[e.jsx(n,{title:"Props rilevanti",children:e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"inputProps"}),`: unico modo per passare attributi ARIA (
`,e.jsx("code",{children:"aria-label"}),", ",e.jsx("code",{children:"aria-labelledby"}),", ",e.jsx("code",{children:"aria-describedby"}),") al"," ",`
`,e.jsx("code",{children:'<input type="checkbox">'}),` sottostante, che è l'elemento da cui gli screen
reader leggono il nome accessibile e lo stato.`]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"required"})," e ",e.jsx("strong",{children:"readOnly"}),`: espongono correttamente lo stato
richiesto/di sola lettura tramite gli attributi nativi dell'input.`]})})]})}),e.jsx(n,{title:"Prop non disponibili",children:e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"color"}),", ",e.jsx("strong",{children:"size"}),`: non sono esposte. Lo switch usa sempre la
stessa palette (grigio/blu) e la stessa dimensione, indipendentemente dal contesto (es.
non è possibile ottenere una variante "error").`]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"sx"}),", ",e.jsx("strong",{children:"className"}),", ",e.jsx("strong",{children:"style"}),`: non sono esposte,
quindi non è possibile personalizzare layout o spaziatura dell'istanza dall'esterno.`]})})]})}),e.jsx(n,{title:"Focus da tastiera",children:e.jsxs(i.p,{children:[`Il componente applica uno stile custom al colore del thumb quando riceve il focus da
tastiera (`,e.jsx("code",{children:"Mui-focusVisible"}),`), sia nello stato unchecked (grigio) sia checked
(blu). Non rimuovere questo stile: aiuta l'utente a individuare l'elemento attivo durante la
navigazione con Tab.`]})}),e.jsx(n,{title:"Esempio accessibile",children:e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-tsx",children:`<MISwitch
  label="Notifiche"
  error="Campo obbligatorio"
/>
`})})})]})]})}function B(s={}){const{wrapper:i}={...l(),...s.components};return i?e.jsx(i,{...s,children:e.jsx(t,{...s})}):t(s)}export{B as default};
