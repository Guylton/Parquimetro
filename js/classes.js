import { converterParaCentavos } from "./utils.js";

const TARIFAS = [
    { valor: 3, tempo: 120 },
    { valor: 1.75, tempo: 60 },
    { valor: 1, tempo: 30 }
];

const TARIFAS_EM_CENTAVOS = TARIFAS.map(tarifa => {
   return {
    tempo: tarifa.tempo,
    valorCentavos: converterParaCentavos(tarifa.valor),
   }; 
})

const TARIFA_POR_TEMPO = TARIFAS_EM_CENTAVOS.reduce((tabela, tarifa) => {
    tabela[tarifa.tempo] = tarifa.valorCentavos;
    return tabela;
}, {});
export class Parquimetro {
    constructor(valorPago) {
        this.valorpago = valorPago;
        this.tempo = 0;
        this.troco = 0;
    }

calcularTempo() {
    const tarifa = TARIFAS.find(item => item.valor <= this.valorpago);
    this.tempo = tarifa ? tarifa.tempo : 0;
    return this.tempo;
}

calcularTroco() {
    const tempo = this.calcularTempo();
    const tarifaCentavos = TARIFA_POR_TEMPO[tempo] ?? 0;
    const valorPagoCentavos = converterParaCentavos(this.valorpago);
    this.troco = (valorPagoCentavos - tarifaCentavos) / 100;
    return this.troco
}
}