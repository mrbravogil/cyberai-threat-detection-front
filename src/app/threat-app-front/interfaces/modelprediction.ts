export interface ModelPrediction {
    flowId : number;
    flowTimestamp: string;
    srcIp: string;
    dstIp: string;
    protocol: number;
    id: number;
    attack: boolean;
    typeAttack: string;
    precision: number;
}
