abstract class TakePhoto{
    constructor(
        public cameraMode: string, 
        public  filter:string
    ){
         
    }

    abstract getSepia(): void
     getReel(): number{
        return 9;
    }
}

class Instagram extends TakePhoto{
    constructor(
        public cameraMode: string,
        public filter: string,
        public burst: number 
    ){
        super(cameraMode, filter)
    }

    getSepia(): void {
        console.log("getting sepia");
    }
    getReel(): number {
        return 4;
    }
}

const user= new Instagram("test", "test", 3);