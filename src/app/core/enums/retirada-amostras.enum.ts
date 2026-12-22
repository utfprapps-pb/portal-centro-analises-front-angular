export enum RetiradaAmostra {
    TRUE = 'Sim, irei retirar minhas amostras e estou ciente do prazo de 30 dias para a retirada. ',
    FALSE = 'Não.'
}

export function getRetiradaAmostraColor(value: 'TRUE' | 'FALSE') {
    return '#b1b1b1';
}

export function getRetiradaAmostraTranslation(value: 'TRUE' | 'FALSE') {
    return RetiradaAmostra[value];
}
