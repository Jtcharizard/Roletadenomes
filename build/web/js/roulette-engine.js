class RouletteWheel {


    constructor(canvasId) {


        this.canvas = document.getElementById(canvasId);

        this.ctx = this.canvas.getContext("2d");


        this.names = [];


        this.angle = 0;

        this.spinning = false;


        this.onSpinComplete = null;


        this.colors = [

            "#ef4444",
            "#3b82f6",
            "#22c55e",
            "#eab308",
            "#a855f7",
            "#f97316"

        ];


        this.draw();

    }






    setNames(names) {


        this.names = [...names];


        this.draw();

    }







    draw() {


        const ctx = this.ctx;

        const canvas = this.canvas;


        ctx.clearRect(

            0,

            0,

            canvas.width,

            canvas.height

        );



        if(this.names.length === 0) {


            ctx.fillStyle = "white";

            ctx.font = "20px Arial";

            ctx.textAlign = "center";


            ctx.fillText(

                "Adicione nomes",

                canvas.width / 2,

                canvas.height / 2

            );


            return;

        }






        const centro = canvas.width / 2;

        const raio = centro - 10;


        const fatia =

            (Math.PI * 2) /

            this.names.length;







        this.names.forEach((nome, index) => {



            ctx.beginPath();


            ctx.moveTo(

                centro,

                centro

            );



            ctx.fillStyle =

                this.colors[index % this.colors.length];



            ctx.arc(

                centro,

                centro,

                raio,

                this.angle + index * fatia,

                this.angle + (index + 1) * fatia

            );



            ctx.fill();





            ctx.save();



            ctx.translate(

                centro,

                centro

            );



            ctx.rotate(

                this.angle +

                index * fatia +

                fatia / 2

            );



            ctx.textAlign = "right";


            ctx.fillStyle = "white";


            ctx.font = "bold 22px Arial";



            ctx.fillText(

                nome,

                raio - 20,

                8

            );



            ctx.restore();



        });


    }







    spin() {


        if(

            this.spinning ||

            this.names.length < 2

        ) {

            return;

        }



        this.spinning = true;



        let velocidade =

            Math.random() * 0.25 + 0.35;



        const tempoTotal = 5000;


        const inicio = performance.now();







        const animar = (tempoAtual) => {



            const passado =

                tempoAtual - inicio;



            this.angle += velocidade;



            velocidade *= 0.9955;



            this.draw();







            if(passado < tempoTotal) {


                requestAnimationFrame(animar);


            }

            else {


                this.finalizar();


            }


        };



        requestAnimationFrame(animar);



    }







    finalizar() {


        this.spinning = false;



        const indice =

            Math.floor(

                Math.random() *

                this.names.length

            );



        const vencedor =

            this.names[indice];





        if(this.onSpinComplete) {


            this.onSpinComplete(vencedor);


        }


    }



}