import{i as f,j as r,r as P}from"./iframe-D9pxADbJ.js";import{P as c}from"./PartyAccountItem-CSNQILlp.js";import{S as I}from"./Stack-D47Zbe-t.js";import{B as N}from"./Button-De2W_bVt.js";import"./preload-helper-PPVm8Dsz.js";import"./PartyAvatar-BzwlYbtg.js";import"./Avatar-CVS2kiNf.js";import"./DefaultPropsProvider-CzXC1c2t.js";import"./createSvgIcon-DPQ6_HK5.js";import"./SvgIcon-kvWrHHZO.js";import"./styled-CpHobJMs.js";import"./useSlot-CaDI6Ms7.js";import"./resolveComponentProps-DROyJwXm.js";import"./isHostComponent-DVu5iVWx.js";import"./useForkRef-C2GSIsxp.js";import"./AccountBalanceRounded-DTRoiZHb.js";import"./Tooltip-Cqg6zqTR.js";import"./Grow-oXyUkLJj.js";import"./useTheme-psN3S_3B.js";import"./utils-DT1KH41N.js";import"./TransitionGroupContext-CHiUu4h9.js";import"./index-BLjSblg7.js";import"./index-DdBRZq04.js";import"./getReactElementRef-DpAuYUPP.js";import"./useControlled-DKgTKUeA.js";import"./Popper-BOPAMYp2.js";import"./ownerDocument-DW-IO8s5.js";import"./Portal-B0VMvwGk.js";import"./useSlotProps-COthk46l.js";import"./Typography-D8pN5Yip.js";import"./createStack-ClfgY_bJ.js";import"./useThemeProps-BrHS1cUU.js";import"./ButtonBase-DAMnZjr2.js";const e="https://assets.cdn.io.italia.it/logos/organizations/",l=[{image:`${e}81000410688.png`,name:"Comune di San Valentino in Abruzzo Citeriore"},{image:`${e}1199250158.png`,name:"Comune di Milano",role:"Referente amministrativo"},{image:`${e}2438750586.png`,name:"Comune di Roma",role:"Referente amministrativo"},{image:`${e}162210348.png`,name:"Comune di Parma",role:"Referente amministrativo"},{image:`${e}82003830161.png`,name:"Comune di Sotto il Monte Giovanni XXIII",role:"Referente amministrativo"},{image:`${e}172960361.png`,name:"Comune di Castelfranco Emilia",role:"Referente amministrativo"},{image:`${e}82001510492.png`,name:"Comune di Campo nell'Elba",role:"Referente amministrativo"},{image:`${e}117100537.png`,name:"Comune di Castiglione della Pescaia",role:"Referente amministrativo"},{image:`${e}142680669.png`,name:"Comune di Pescasseroli"},{image:`${e}189800204.png`,name:"Comune di Mantova",role:"Referente amministrativo"},{image:`${e}82002590105.png`,name:"Comune di Ne",role:"Referente amministrativo"},{image:`${e}74260845.png`,name:"Comune di Agrigento",role:"Referente amministrativo"},{image:`${e}80001950403.png`,name:"Comune di Castrocaro Terme e Terra del Sole",role:"Referente amministrativo"},{image:void 0,name:"Ente senza stemma",role:"Referente amministrativo"},{image:`${e}339370272.png`,name:`Commissario straordinario per la realizzazione di
    approdi temporanei e di interventi complementari per la
    salvaguardia di Venezia e della sua laguna e ulteriori
    interventi per la salvaguardia della laguna di Venezia`,role:"Operatore - Operatore API Operatore - Operatore API"},{image:`${e}172960361.png`,name:"Amministrazione Comunale",role:"Referente amministrativo",parentName:"Comune di Castelfranco Emilia"}],s={image:`${e}172960361.png`,name:"Amministrazione Comunale",role:"Referente amministrativo",parentName:"Comune di Castelfranco Emilia"},g=500,n=[],C=a=>{if(n.length===0)for(const[t]of a.entries())n.push(t);const i=Math.floor(Math.random()*n.length),d=n[i];return n.splice(i,1),a.indexOf(a[d])},ae={title:"Components/PartyAccountItem",component:c,decorators:[a=>r.jsx("div",{style:{padding:"1em",backgroundColor:"#F5F5F5"},children:r.jsx(a,{})})],parameters:{chromatic:{viewports:f.filter(a=>a<=g)}}},u=a=>{const[i,d]=P.useState(0),t=l[i],y=()=>{const x=C(l);d(x)};return r.jsxs(I,{gap:2,alignItems:"flex-start",sx:{maxWidth:g},children:[r.jsx(N,{variant:"contained",onClick:y,children:"Get random Party"}),r.jsx(c,{...a,image:t.image,partyName:t.name,partyRole:t.role,parentPartyName:t.parentName})]})},m=u.bind({});m.args={noWrap:!1};const o=u.bind({});o.args={noWrap:!0};const p=a=>r.jsx(c,{...a,image:s.image,partyName:s.name,partyRole:s.role,parentPartyName:s.parentName}),te=["Default","NoWrap","WithParentName"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`args => {
  const [randomIndex, setRandomIndex] = useState(0);
  const item = partyMockImages[randomIndex];
  const getRandomParty = () => {
    const randomNumber = randomValueFromArray(partyMockImages);
    setRandomIndex(randomNumber);
  };
  return <Stack gap={2} alignItems="flex-start" sx={{
    maxWidth: componentMaxWidth
  }}>
      <Button variant="contained" onClick={getRandomParty}>
        Get random Party
      </Button>

      <PartyAccountItem {...args} image={item.image} partyName={item.name} partyRole={item.role} parentPartyName={item.parentName} />
    </Stack>;
}`,...m.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`args => {
  const [randomIndex, setRandomIndex] = useState(0);
  const item = partyMockImages[randomIndex];
  const getRandomParty = () => {
    const randomNumber = randomValueFromArray(partyMockImages);
    setRandomIndex(randomNumber);
  };
  return <Stack gap={2} alignItems="flex-start" sx={{
    maxWidth: componentMaxWidth
  }}>
      <Button variant="contained" onClick={getRandomParty}>
        Get random Party
      </Button>

      <PartyAccountItem {...args} image={item.image} partyName={item.name} partyRole={item.role} parentPartyName={item.parentName} />
    </Stack>;
}`,...o.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"args => <PartyAccountItem {...args} image={itemWithParentName.image} partyName={itemWithParentName.name} partyRole={itemWithParentName.role} parentPartyName={itemWithParentName.parentName} />",...p.parameters?.docs?.source}}};export{m as Default,o as NoWrap,p as WithParentName,te as __namedExportsOrder,ae as default};
