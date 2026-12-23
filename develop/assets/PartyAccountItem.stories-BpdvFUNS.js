import{i as f,j as r,r as P}from"./iframe-BVLpe14g.js";import{P as c}from"./PartyAccountItem-BP-uvlS7.js";import{S as I}from"./Stack-CkpI1YJx.js";import{B as N}from"./Button-CRU6r8Iu.js";import"./preload-helper-PPVm8Dsz.js";import"./PartyAvatar-D4NMH-tQ.js";import"./Avatar-DnqYDEr7.js";import"./DefaultPropsProvider-DPSQB2GH.js";import"./createSvgIcon-DbsIMFv5.js";import"./SvgIcon-jNX6RmMs.js";import"./styled-BiWrk-OW.js";import"./useSlot-LE2kQYmw.js";import"./resolveComponentProps-BwNPjRxA.js";import"./isHostComponent-DVu5iVWx.js";import"./useForkRef-C2lsCeob.js";import"./AccountBalanceRounded-DMV4xRcP.js";import"./Tooltip-DGoeAoVm.js";import"./Grow-4z6dkkk-.js";import"./useTheme-DnqPpJig.js";import"./utils-DXaDSjpS.js";import"./TransitionGroupContext-DXITDZwL.js";import"./index-BXq0gsfZ.js";import"./index-DB9AFyhZ.js";import"./getReactElementRef-BHfZmxda.js";import"./useControlled-B1UsJm5M.js";import"./Popper-Cy6R4Jgq.js";import"./ownerDocument-DW-IO8s5.js";import"./Portal-CA4JDm9z.js";import"./useSlotProps-BFV3fHso.js";import"./Typography-C6sOAg0Q.js";import"./createStack-C-R3GxUN.js";import"./useThemeProps-CgJHIWYa.js";import"./ButtonBase-BOUa1cbC.js";const e="https://assets.cdn.io.italia.it/logos/organizations/",l=[{image:`${e}81000410688.png`,name:"Comune di San Valentino in Abruzzo Citeriore"},{image:`${e}1199250158.png`,name:"Comune di Milano",role:"Referente amministrativo"},{image:`${e}2438750586.png`,name:"Comune di Roma",role:"Referente amministrativo"},{image:`${e}162210348.png`,name:"Comune di Parma",role:"Referente amministrativo"},{image:`${e}82003830161.png`,name:"Comune di Sotto il Monte Giovanni XXIII",role:"Referente amministrativo"},{image:`${e}172960361.png`,name:"Comune di Castelfranco Emilia",role:"Referente amministrativo"},{image:`${e}82001510492.png`,name:"Comune di Campo nell'Elba",role:"Referente amministrativo"},{image:`${e}117100537.png`,name:"Comune di Castiglione della Pescaia",role:"Referente amministrativo"},{image:`${e}142680669.png`,name:"Comune di Pescasseroli"},{image:`${e}189800204.png`,name:"Comune di Mantova",role:"Referente amministrativo"},{image:`${e}82002590105.png`,name:"Comune di Ne",role:"Referente amministrativo"},{image:`${e}74260845.png`,name:"Comune di Agrigento",role:"Referente amministrativo"},{image:`${e}80001950403.png`,name:"Comune di Castrocaro Terme e Terra del Sole",role:"Referente amministrativo"},{image:void 0,name:"Ente senza stemma",role:"Referente amministrativo"},{image:`${e}339370272.png`,name:`Commissario straordinario per la realizzazione di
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
