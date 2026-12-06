class Parquimetro {
    constructor(valorPago) {
        this.valorpago = valorPago;
        this.tempo = 0;
        this.troco = 0;
    }

calcularTempo() {
        if (this.valorpago >= 3) {
            this.tempo = 120;
        } else if (this.valorpago >= 1.75) {
            this.tempo = 60;
        } else if (this.valorpago >= 1) {
            this.tempo = 30;
        } else {
            this.tempo = 0;
        }

        return this.tempo;
    }

calcularTroco() {
    const tempo = this.calcularTempo();
    let tarifaCentavos = 0;
    if (tempo === 120) {
        tarifaCentavos = 300;
    } else if (tempo === 60) {
        tarifaCentavos = 175;
    } else if (tempo === 30) {
        tarifaCentavos = 100;
    }
    const valorPagoCentavos = Math.round(this.valorpago * 100);
    this.troco = (valorPagoCentavos - tarifaCentavos) / 100;
    return this.troco;
}
}
const formulario = document.getElementById('formulario');
const campoValorPago = document.getElementById('valor');
const resultado = document.getElementById('resultado');

formulario.addEventListener('submit', function (event) {
    event.preventDefault();
    const valorPago = parseFloat(campoValorPago.value);

    if (Number.isNaN(valorPago)){
        resultado.textContent = 'Por favor, insira um valor válido.';
        return;
    }

    const parquimetro = new Parquimetro(valorPago);
    const tempo = parquimetro.calcularTempo();

    if (tempo === 0) {
        resultado.textContent = 'Valor insuficiente para estacionar.';
        return;
    }
    const troco = parquimetro.calcularTroco();
    const trocoFormatado = troco.toFixed(2).replace('.', ',');
    resultado.textContent = `Tempo: ${tempo} minutos. Troco: R$ ${trocoFormatado}`;
});