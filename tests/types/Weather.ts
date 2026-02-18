export interface Weather {
    current_weather:{
        time:string;
        interval:number;
        temperature:number;
        windspeed:number;
        winddirection: number;
        is_day:number;
        weathercode: number;
    }
}