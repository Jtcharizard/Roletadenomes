class RouletteManager {


    constructor() {

        this.roletas = {};

    }






    criarRoleta(canvasId) {


        const roleta =

            new RouletteWheel(canvasId);



        this.roletas[canvasId] = roleta;



        return roleta;


    }








    atualizarRoleta(canvasId, nomes) {


        const roleta =

            this.roletas[canvasId];



        if(!roleta) {

            return;

        }



        roleta.setNames(nomes);


    }








    girar(canvasId, callback) {


        const roleta =

            this.roletas[canvasId];



        if(!roleta) {

            return;

        }



        roleta.onSpinComplete = callback;



        roleta.spin();


    }



}