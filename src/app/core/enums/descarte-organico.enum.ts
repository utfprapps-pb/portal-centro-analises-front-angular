export enum DescarteOrganico {
    SOH = 'Solvente orgânico halogenado',
    SONHME5 = 'Solvente orgânico não halogenado com <b>teor de água de até 5% </b>',
    SONHMA5 = 'Solvente orgânico não halogenado com <b>teor de água superior a 5% </b>',
    OTHER = 'Outro'
}

export function getDescarteOrganicoColor(value: 'SOH' | 'SONHME5' | 'SONHMA5' | 'OTHER') {
    return '#b1b1b1';
}

export function getDescarteOrganicoTranslation(value: 'SOH' | 'SONHME5' | 'SONHMA5' | 'OTHER') {
    return DescarteOrganico[value];
}
