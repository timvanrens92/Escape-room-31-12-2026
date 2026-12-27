// Antwoorden staan hier alleen als hash; hints en uitleg zijn versleuteld met de dealercode.
const ZOUT="middernacht-2026";
const HANDEN=[
 {
  "n": 1,
  "titel": "Het afscheidsbriefje",
  "type": "puzzel",
  "kort": "Lees het briefje van de croupier en ontcijfer zijn laatste hand.",
  "hash": "70a74e256762be28b01c0eadd13533d5fe37336860fe921eeb5985272a92c54b"
 },
 {
  "n": 2,
  "titel": "Het rad",
  "type": "puzzel",
  "kort": "Volg de bal over het roulettewiel. Zet de drie nummers achter elkaar.",
  "krijg": "10",
  "hash": "00d57e48cd0606e8465f57b3c52133895c72f28e116145470611a38755d78acf"
 },
 {
  "n": 3,
  "titel": "Tellen",
  "type": "dealer",
  "kort": "Dealeropdracht. Roep de dealer erbij als jullie klaarzitten.",
  "hash": "c174933b45e08fce9517ba792d1caf2fa068ab8723a1be6803f49e23d8d1f86f"
 },
 {
  "n": 4,
  "titel": "De tafel van negen",
  "type": "puzzel",
  "kort": "Vul de speeltafel in. De diagonaal is de code.",
  "krijg": "J",
  "hash": "fecd94462a3a4d05172500bc6bd268c8b7462b2bc648cf80d146045ed1dc678d"
 },
 {
  "n": 5,
  "titel": "Bouwen",
  "type": "dealer",
  "kort": "Dealeropdracht. Bouw eerst, roep dan de dealer om te keuren.",
  "hash": "6692babc472c87a4d4b434cb91469e57bddddfd1d099d0c5401bac6c6c100e02"
 },
 {
  "n": 6,
  "titel": "Vier verdachten",
  "type": "puzzel",
  "kort": "Eén verdachte spreekt de waarheid. Wie heeft de sleutel?",
  "krijg": "Q",
  "hash": "e6e5dd4f552c402e48f719b3b2589397c0854d635eb02b630eccf117d006d104"
 },
 {
  "n": 7,
  "titel": "De gokkast",
  "type": "puzzel",
  "kort": "Reken uit wat elk symbool waard is. Kijk goed naar de laatste rij.",
  "hash": "bc08f33ecf00d693bea474cfded09fedb17545d04af225b2253142b69fa04c72"
 },
 {
  "n": 8,
  "titel": "Bluffen",
  "type": "dealer",
  "kort": "Dealeropdracht. Bedenk jullie bluf en roep dan de dealer.",
  "krijg": "K",
  "hash": "a1b898257160c37ded8a1be1e05ac3c05fb6b75469891f9ade7d260d4de050b5"
 },
 {
  "n": 9,
  "titel": "Kaartentaal",
  "type": "puzzel",
  "kort": "De croupier schreef in kaarten waar hij zijn laatste kaart verstopte. Vul het laatste woord in.",
  "tekst": true,
  "hash": "3295328e9d5590b725dd3bf7b47180a974fdc71fa9684f76d70e4b360c4d3f47"
 },
 {
  "n": 10,
  "titel": "De laatste hand",
  "type": "puzzel",
  "kort": "Leg de Royal Flush zoals Big Sal dat doet. De kluis wacht op vijf cijfers.",
  "krijg": "A",
  "hash": "a3d7b6253fa2ace90a4d5d2e78b45f85a501605ae861d4e4f8b1c234dadaa8db"
 }
];
const KLUIS={"zout":"UieLSLYMIYXh2zdBToi60Q==","iv":"rRcmmJrF/OFAf5Yj","rondes":250000,"data":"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"};
