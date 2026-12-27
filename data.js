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
const KLUIS={"zout":"BTOV8MnRiJ/SQHCle5thOw==","iv":"NIvKkmHbqr9GnChS","rondes":250000,"data":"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"};
