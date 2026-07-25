class AudioManager {


    constructor(){


        this.spin =

        document.getElementById("somGiro");



        this.winner =

        document.getElementById("somVencedor");





        if(this.spin){


            this.spin.loop = false;


            this.spin.preload = "auto";


        }






        if(this.winner){


            this.winner.loop = false;


            this.winner.preload = "auto";


        }



    }









    tocarGiro(){


        if(!this.spin)

        return;





        this.spin.pause();


        this.spin.currentTime = 0;





        this.spin.play()

        .catch(()=>{});







        // corta o som do giro antes do vencedor

        setTimeout(()=>{


            this.pararGiro();



        },4500);



    }









    pararGiro(){



        if(!this.spin)

        return;





        this.spin.pause();


        this.spin.currentTime = 0;



    }









    tocarVencedor(){



        if(!this.winner)

        return;





        // garante que nenhum som de giro fique por cima

        this.pararGiro();





        this.winner.pause();


        this.winner.currentTime = 0;





        this.winner.play()

        .catch(()=>{});



    }









    pararVencedor(){



        if(!this.winner)

        return;





        this.winner.pause();


        this.winner.currentTime = 0;



    }









    pararTudo(){



        this.pararGiro();


        this.pararVencedor();



    }









    setVolume(volume){



        volume = Math.max(

            0,

            Math.min(

                1,

                volume

            )

        );





        if(this.spin)

        this.spin.volume = volume;





        if(this.winner)

        this.winner.volume = volume;



    }









    mutar(mudo){



        if(this.spin)

        this.spin.muted = mudo;





        if(this.winner)

        this.winner.muted = mudo;



    }



}





const audioManager = new AudioManager();