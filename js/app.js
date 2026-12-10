import { Parquimetro } from './classes.js';
import { formatarTroco } from './utils.js';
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
    const trocoFormatado = formatarTroco(troco);
    resultado.textContent = `Tempo: ${tempo} minutos. Troco: R$ ${trocoFormatado}`;
});
