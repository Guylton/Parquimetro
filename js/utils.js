export function converterParaCentavos(valor) {    
    return Math.round(valor * 100);
    }
export function formatarTroco(valor) {
    return valor.toFixed(2).replace('.',',');
}