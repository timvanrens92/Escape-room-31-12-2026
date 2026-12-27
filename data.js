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
const KLUIS={"zout":"CIl92Yqtbyh/r/h+FV9qXw==","iv":"9DGAsDZiEiFznjfY","rondes":250000,"data":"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"};
