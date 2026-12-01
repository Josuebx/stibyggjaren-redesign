export type Example = { title: string; place?: string; img: string };
export type Service = {
  no: string;
  slug: string;
  title: string;
  short: string;
  img: string;
  text: string;
  examples: Example[];
};

export const services: Service[] = [
  {
    no: '01', slug: 'steinhus', title: 'Steinhus', short: 'Sel, stover, eldhus og fjøs',
    img: '/img/tj-steinhus.webp',
    text: 'Fra falleferdige eldhus og ruiner, til stolte sel og steinstover. Sherpaene bygger opp igjen, og restaurerer historiske steinbyggverk til det det engang var, eller enda bedre.',
    examples: [
      { title: 'Steinfjøs', place: 'Vestre Gausdal', img: '/img/steinfjos.webp' },
      { title: 'Steinsel / -støl', place: 'Brennesteinane, Luster', img: '/img/steinsel.webp' },
      { title: 'Eldhus av stein', place: 'Øyrabu, Haukedalen', img: '/img/eldhus.webp' },
    ],
  },
  {
    no: '02', slug: 'grunnmurer', title: 'Grunnmurer', short: 'Fundament for trehus, løer og fjøs',
    img: '/img/tj-grunnmurer.webp',
    text: 'Grunnmurer til trehus, løer og fjøs. Vi tar ned, sikrer og murer opp igjen, slik at bygningen får et trygt fundament for nye generasjoner.',
    examples: [
      { title: 'Grunnmur, husmannsplass', place: 'Kvalen', img: '/img/kvalen.webp' },
      { title: 'Løe, grunnmur', place: 'Ormeli, Luster', img: '/img/ormeli-loe.webp' },
      { title: 'Fjøs, grunnmur', place: 'Rindalen', img: '/img/rindalen.webp' },
    ],
  },
  {
    no: '03', slug: 'trapper', title: 'Trapper', short: 'Hage, inngangsparti og ferdselsstier',
    img: '/img/tj-trapper.webp',
    text: 'Steintrapper i hager, ved inngangspartier og på gamle ferdselsveier. Hvert trinn tilpasses terrenget og steinen som finnes på stedet.',
    examples: [
      { title: 'Inngangstrapp', place: 'Eker Gård, Skammestein', img: '/img/eker-trapp.webp' },
      { title: 'Munketrappene', place: 'Gammel ferdselssti', img: '/img/munketrappene.webp' },
      { title: 'Steintrapp på stølsveg', place: 'Austgulen', img: '/img/austgul-trapp.webp' },
    ],
  },
  {
    no: '04', slug: 'steinsetting', title: 'Steinsetting / hellelegging', short: 'Brolegging av tun, plasser og stier',
    img: '/img/tj-steinsetting.webp',
    text: 'Brolegging og hellelegging i naturstein på tun, plasser og stier. Vakkert, slitesterkt og tilpasset omgivelsene.',
    examples: [
      { title: 'Brolegging med naturstein', img: '/img/brolegging.webp' },
      { title: 'Steinsetting på stier', img: '/img/steinsetting-sti.webp' },
    ],
  },
  {
    no: '05', slug: 'stottemurer', title: 'Bakkemurer / støttemurer', short: 'Tar opp terreng og høydeforskjeller',
    img: '/img/tj-stottemurer.webp',
    text: 'Tørrmurte bakkemurer og støttemurer som tar opp høydeforskjeller og holder terrenget på plass, i hagen, langs veien og i bratt lende.',
    examples: [
      { title: 'Hagemur', place: 'Lyngseidet, Lyngen', img: '/img/hagemur.webp' },
    ],
  },
  {
    no: '06', slug: 'vegmurer', title: 'Vegmurer og sti-murer', short: 'Murer som bærer veier og stier',
    img: '/img/tj-vegmurer.webp',
    text: 'Murer som bærer veier og stier, fra historiske kongeveier og postveier til stølsstier i fjellet.',
    examples: [
      { title: 'Sti-mur som bærer stølssti', img: '/img/stimur.webp' },
      { title: 'Kongeveien', place: 'Lærdal', img: '/img/kongeveien-mur.webp' },
    ],
  },
  {
    no: '07', slug: 'stier', title: 'Stier / slitasjeskader', short: 'Utbedring og steinsetting av stier',
    img: '/img/tj-stier.webp',
    text: 'Har stien blitt bred og våt av mye ferdsel? Vi utbedrer slitasjeskader og steinsetter stier i nasjonalparker, turområder og til hytter.',
    examples: [
      { title: 'Utbedring av slitasjeskade', img: '/img/sti-slitasje.webp' },
      { title: 'Stier i nasjonalparker', img: '/img/nasjonalpark.webp' },
      { title: 'Steinsatte stier til dagsturhytter', img: '/img/dagsturhytter.webp' },
    ],
  },
  {
    no: '08', slug: 'steingard', title: 'Steingard / frittstående mur', short: 'Kirkegårdsmurer, gardsgrenser og hagemurer',
    img: '/img/tj-steingard.webp',
    text: 'Steingarder og frittstående murer: kirkegårdsmurer, gardsgrenser og hagemurer, bygget med forband slik tradisjonen tilsier.',
    examples: [
      { title: 'Kyrkjegardsmur', place: 'Evanger', img: '/img/evanger.webp' },
    ],
  },
  {
    no: '09', slug: 'hvileplasser', title: 'Benker og bord / hvileplasser', short: 'Møbler i stein langs stien',
    img: '/img/tj-benker.webp',
    text: 'Hvileplasser, benker og bord i naturstein langs stier og ved utsiktspunkter. Robuste møbler som hører hjemme i landskapet.',
    examples: [],
  },
  {
    no: '10', slug: 'broer', title: 'Broer', short: 'Hellebroer, landkar og brokar',
    img: '/img/tj-broer.webp',
    text: 'Hellebroer, kragede broer og landkar i stein. Vi restaurerer gamle broer og bygger nye med tradisjonelle teknikker.',
    examples: [
      { title: 'Hellebro, kraget ut mot toppen', img: '/img/hellebro.webp' },
      { title: 'Landkar (brofeste) og brokar', img: '/img/landkar.webp' },
    ],
  },
  {
    no: '11', slug: 'vannrenner', title: 'Vannrenner', short: 'Stikkrenner og sidemurer til bekker',
    img: '/img/tj-vannrenner.webp',
    text: 'Stikkrenner, vannrenner og sidemurer til bekker og elver, som leder vannet bort og beskytter stier, trapper og murer.',
    examples: [
      { title: 'Stikkrenne under steintrapp', place: 'Sørkjosen, Troms', img: '/img/stikkrenne.webp' },
      { title: 'Vannrenne langs trapp og mur', img: '/img/vannrenne-trapp.webp' },
    ],
  },
  {
    no: '12', slug: 'andre', title: 'Andre steinbyggverk', short: 'Kaier, demninger, forblending m.m.',
    img: '/img/gapahuk.webp',
    text: 'Kaier, demninger, forblending og andre oppgaver i naturstein. Har du et prosjekt som ikke passer i en kategori? Spør oss.',
    examples: [
      { title: 'Gapahuk i kveldsol', place: 'Molden, Luster', img: '/img/gapahuk.webp' },
    ],
  },
  {
    no: '13', slug: 'vedlikehold', title: 'Vedlikehold', short: 'Nytt liv til stier og murer',
    img: '/img/sti-skog.webp',
    text: 'Har stien blitt 10 meter i bredden, eller trenger støttemuren selv støtte? Vi hjelper deg med vedlikeholdet, gir stien nytt liv og gjør støttemuren trygg igjen.',
    examples: [],
  },
];

export const omOssSub = [
  { label: 'Våre sherpaer fra Nepal – steineksperter', href: '/om-oss#sherpaer' },
  { label: 'Vår kompetanse på steinbyggverk', href: '/om-oss#kompetanse' },
  { label: 'Samarbeid med kulturminne-forvaltere', href: '/om-oss#kulturminner' },
  { label: 'Bedriftens historie', href: '/om-oss#historie' },
];

export const contact = {
  company: 'Stibyggjaren AS',
  org: '999 657 095',
  street: 'Mørkridsvegen 421',
  city: '6876 Skjolden',
  phone: '928 01 937',
  phoneHref: 'tel:+4792801937',
  email: 'stig@stibyggjaren.no',
  ceo: 'Geirr N. Vetti',
  ceoEmail: 'post@gnvetti.com',
  pm: 'Stig Tvedt',
};
