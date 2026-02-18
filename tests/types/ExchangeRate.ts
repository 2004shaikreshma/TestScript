 export interface ExchangeRate {
    success:boolean;
    error:{
        code:number;
        type:string;
        info:string;
    }
 }