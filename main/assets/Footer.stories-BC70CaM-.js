import{i as p,j as e}from"./iframe-D9pxADbJ.js";import{F as g,a as m}from"./FooterCheckout-DgA0J8jY.js";import"./preload-helper-PPVm8Dsz.js";import"./Container-DRc9cf0d.js";import"./styled-CpHobJMs.js";import"./createStack-ClfgY_bJ.js";import"./useThemeProps-BrHS1cUU.js";import"./DefaultPropsProvider-CzXC1c2t.js";import"./Typography-D8pN5Yip.js";import"./LogoPagoPACompany-CC7hrhcF.js";import"./Stack-D47Zbe-t.js";import"./Link-CrqLF7Od.js";import"./TransitionGroupContext-CHiUu4h9.js";import"./useForkRef-C2GSIsxp.js";import"./FundedByNextGenerationEU-8mURj4Or.js";import"./MediumIcon-B7KqSd_J.js";import"./SvgIcon-kvWrHHZO.js";import"./useTheme-psN3S_3B.js";import"./createSvgIcon-DPQ6_HK5.js";import"./ButtonNaked-CA1_rwaX.js";import"./Button-De2W_bVt.js";import"./ButtonBase-DAMnZjr2.js";import"./Menu-MfB3veFs.js";import"./useSlotProps-COthk46l.js";import"./resolveComponentProps-DROyJwXm.js";import"./isHostComponent-DVu5iVWx.js";import"./Paper-B7K8mc10.js";import"./Grow-oXyUkLJj.js";import"./utils-DT1KH41N.js";import"./index-BLjSblg7.js";import"./index-DdBRZq04.js";import"./getReactElementRef-DpAuYUPP.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-ZxweggqD.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-B0VMvwGk.js";import"./Backdrop-BLMpbeB0.js";import"./List-DSdTtAuH.js";import"./ListContext-D-I6D_dd.js";import"./MenuItem-CCTc3SH3.js";import"./listItemIconClasses-ChCCXFi7.js";import"./listItemTextClasses-Xw9iro6I.js";import"./dividerClasses-B7J4iwZs.js";const re={title:"Components/Footer (WIP)",component:g,decorators:[t=>e.jsx("div",{style:{padding:0,backgroundColor:"#F5F5F5"},children:e.jsx(t,{})})],parameters:{controls:{hideNoControlsWarning:!0},chromatic:{viewports:p}},argTypes:{legalInfo:{control:!1},companyLink:{control:!1},loggedUser:{description:"If true, it renders the PostLogin version of the Footer. If false, it renders the PreLogin version.",table:{defaultValue:{summary:"false"}}},hideProductsColumn:{description:"If true, it will not render the products column. As default, the column will be visible",table:{defaultValue:{summary:"false"}}},langSwitchAriaLabel:{control:{type:"text"},description:'Accessible name of the language button, in the current language. It is followed by the current language label (e.g. "Seleziona lingua: Italiano").',table:{type:{summary:"string"},defaultValue:{summary:"Seleziona lingua"}}},productsTitle:{table:{defaultValue:{summary:"Prodotti e Servizi"}}},productsJsonUrl:{description:"This URL contains a json with the list of products to list inside the Footer.",table:{defaultValue:{summary:"https://selfcare.pagopa.it/assets/products.json"}}}}},r=e.jsxs("span",{style:{whiteSpace:"pre-line"},children:[e.jsx("b",{children:"PagoPA S.p.A."})," — società per azioni con socio unico - capitale sociale di euro 1,000,000 interamente versato - sede legale in Roma, Piazza Colonna 370,",`
`,"CAP 00187 - n. di iscrizione a Registro Imprese di Roma, CF e P.IVA 15376371009"]}),l={it:{it:"Italiano",en:"Inglese",fr:"Francese"},en:{it:"Italian",en:"English",fr:"French"},fr:{it:"Italien",en:"Anglais",fr:"Français"}},u={it:"Italiano",en:"English",fr:"Français"},a={href:"https://www.pagopa.it/"},s=[{label:"Informativa Privacy",href:"#informativa-privacy",linkType:"internal"},{label:"Diritto alla protezione dei dati personali",href:"#diritto-allaprotezionedipersonalidati",linkType:"internal"},{label:"Termini e condizioni",href:"#terms-conditions",linkType:"internal"},{label:"Accessibilità",href:"#accessibility",linkType:"internal"}],d=[{label:"Informativa Privacy",href:"#informativa-privacy",linkType:"internal"},{label:"Termini e condizioni",href:"#terms-conditions",linkType:"internal"},{label:"Accessibilità",href:"#accessibility",linkType:"internal"}],c={aboutUs:{title:void 0,links:[{label:"Chi siamo",href:"#chi-siamo",linkType:"internal"},{label:"PNRR",href:"#pnrr",linkType:"internal"},{label:"Media",href:"#media",linkType:"internal"},{label:"Lavora con noi",href:"#lavora-con-noi",linkType:"internal"}]},resources:{title:"Risorse",links:[{label:"Informativa Privacy",href:"#informativa-privacy",linkType:"internal"},{label:"Certificazioni",href:"#certificazioni",linkType:"internal"},{label:"Sicurezza delle informazioni",href:"#sicurezza-delle-informazioni",linkType:"internal"},{label:"Diritto alla protezione dei dati personali",linkType:"internal",onClick:()=>{console.log("onClick")}},{label:"Preferenze Cookie",href:"#preferenze-cookie",linkType:"internal",onClick:()=>{console.log("onClick")}},{label:"Termini e Condizioni",href:"#terms-conditions",linkType:"internal"},{label:"Società trasparente",href:"#societa-trasparente",linkType:"internal"},{label:"Responsible Disclosure Policy",href:"#responsible-disclosure-policy",linkType:"internal"},{label:"Modello 321",href:"#modello-321",linkType:"internal"}]},followUs:{title:"Seguici su",socialLinks:[{icon:"linkedin",title:"LinkedIn",href:"https://www.linkedin.com/company/pagopa/"},{icon:"instagram",title:"Instagram",href:"https://www.instagram.com/pagopaspa/"},{icon:"threads",title:"Threads",href:"https://www.threads.net/@pagopaspa"},{icon:"youtube",title:"Youtube",href:"https://www.youtube.com/channel/UCFBGOEJUPQ6t3xtZFc_UIEQ"},{icon:"medium",title:"Medium",href:"https://pagopa.medium.com/"}],links:[{label:"Accessibilità",href:"#accessibilità",linkType:"internal"}]}},n={args:{loggedUser:!1,companyLink:a,legalInfo:r,postLoginLinks:s,preLoginLinks:c,currentLangCode:"it",langSwitchAriaLabel:"Seleziona lingua",onLanguageChanged:()=>{console.log("Changed Language")},languages:l,onExit:t=>{console.log("Executing exit Action"),t()},productsJsonUrl:"https://uat.selfcare.pagopa.it/assets/products.json",productsTitle:"Prodotti e Servizi",hideProductsColumn:!1}},i={args:{loggedUser:!0,companyLink:a,legalInfo:r,postLoginLinks:s,preLoginLinks:c,currentLangCode:"it",langSwitchAriaLabel:"Seleziona lingua",onLanguageChanged:()=>{console.log("Changed Language")},languages:u,productsJsonUrl:"https://uat.selfcare.pagopa.it/assets/products.json",productsTitle:"Prodotti e Servizi",hideProductsColumn:!1}},o={render:()=>e.jsx(m,{companyLink:a,links:d,currentLangCode:"it",onLanguageChanged:()=>{console.log("Changed Language")},languages:l,onExit:()=>{console.log("Exit Action Blocked")}})},le=["PreLogin","PostLogin","Checkout"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    loggedUser: false,
    companyLink: pagoPALink,
    legalInfo: companyLegalInfo,
    postLoginLinks,
    preLoginLinks,
    currentLangCode: 'it',
    langSwitchAriaLabel: 'Seleziona lingua',
    onLanguageChanged: () => {
      console.log('Changed Language');
    },
    languages: LANGUAGES,
    onExit: exitAction => {
      console.log('Executing exit Action');
      exitAction();
    },
    productsJsonUrl: 'https://uat.selfcare.pagopa.it/assets/products.json',
    productsTitle: 'Prodotti e Servizi',
    hideProductsColumn: false
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    loggedUser: true,
    companyLink: pagoPALink,
    legalInfo: companyLegalInfo,
    postLoginLinks,
    preLoginLinks,
    currentLangCode: 'it',
    langSwitchAriaLabel: 'Seleziona lingua',
    onLanguageChanged: () => {
      console.log('Changed Language');
    },
    languages: LANGUAGES_FLAT,
    productsJsonUrl: 'https://uat.selfcare.pagopa.it/assets/products.json',
    productsTitle: 'Prodotti e Servizi',
    hideProductsColumn: false
  }
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <FooterCheckout companyLink={pagoPALink} links={checkoutLinks} currentLangCode={'it'} onLanguageChanged={() => {
    console.log('Changed Language');
  }} languages={LANGUAGES} onExit={() => {
    console.log('Exit Action Blocked');
  }} />
}`,...o.parameters?.docs?.source}}};export{o as Checkout,i as PostLogin,n as PreLogin,le as __namedExportsOrder,re as default};
