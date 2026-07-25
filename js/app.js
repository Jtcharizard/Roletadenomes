document.addEventListener("DOMContentLoaded", () => {


    const manager = new RouletteManager();


    manager.criarRoleta("roletaCanvas1");

    manager.criarRoleta("roletaCanvas2");



    let nomesRoleta1 = [];

    let nomesRoleta2 = [];


    let roletaSelecionada = 1;


    let historico = [];


    let somAtivo = true;





    const inputNome =
    document.getElementById("inputNome");


    const btnAdicionar =
    document.getElementById("btnAdicionar");


    const btnLimpar =
    document.getElementById("btnLimpar");


    const listaParticipantes =
    document.getElementById("listaParticipantes");


    const totalParticipantes =
    document.getElementById("totalParticipantes");



    const nomeVencedor =
    document.getElementById("nomeVencedor");


    const numeroRoleta =
    document.getElementById("numeroRoleta");



    const listaHistorico =
    document.getElementById("listaHistorico");


    const btnLimparHistorico =
    document.getElementById("btnLimparHistorico");



    const removerVencedor =
    document.getElementById("removerVencedor");



    const btnGirar1 =
    document.getElementById("btnGirar1");


    const btnGirar2 =
    document.getElementById("btnGirar2");



    const selecionarRoleta1 =
    document.getElementById("selecionarRoleta1");


    const selecionarRoleta2 =
    document.getElementById("selecionarRoleta2");



    const btnSom =
    document.getElementById("btnSom");









    function soltarConfete(){


        if(window.confetti){


            confetti({


                particleCount:150,


                spread:100,


                origin:{
                    y:0.6
                }


            });


        }


    }









    function tocarGiro(){


        if(!somAtivo)

        return;



        if(typeof audioManager !== "undefined"){


            audioManager.tocarGiro();


        }


    }









    function tocarVencedor(){


        if(!somAtivo)

        return;



        if(typeof audioManager !== "undefined"){


            audioManager.tocarVencedor();


        }


    }









    function pegarLista(){


        if(roletaSelecionada === 1){


            return nomesRoleta1;


        }


        return nomesRoleta2;


    }
        function atualizar(){


        listaParticipantes.innerHTML = "";



        pegarLista()

        .forEach((nome,index)=>{



            const li =

            document.createElement("li");



            li.innerHTML = `


            <span>${nome}</span>



            <div>


            <button

            class="editar"

            data-index="${index}">

            ✏️

            </button>





            <button

            class="remover"

            data-index="${index}">

            X

            </button>


            </div>


            `;



            listaParticipantes.appendChild(li);



        });





        totalParticipantes.textContent =

        pegarLista().length;







        manager.atualizarRoleta(

            "roletaCanvas1",

            nomesRoleta1

        );





        manager.atualizarRoleta(

            "roletaCanvas2",

            nomesRoleta2

        );







        btnGirar1.disabled =

        nomesRoleta1.length < 2;





        btnGirar2.disabled =

        nomesRoleta2.length < 2;



    }









    function mostrarVencedor(nome, numero){



        nomeVencedor.innerText =

        "🏆 " + nome;



        numeroRoleta.innerText =

        "Roleta " + numero;





        nomeVencedor.classList.remove(

            "animar-vencedor"

        );



        void nomeVencedor.offsetWidth;



        nomeVencedor.classList.add(

            "animar-vencedor"

        );



    }









    function adicionarHistorico(nome, numero){



        historico.unshift({


            nome:nome,


            roleta:numero


        });



        renderHistorico();



    }









    function renderHistorico(){



        listaHistorico.innerHTML = "";



        historico.forEach(item=>{



            const li =

            document.createElement("li");



            li.innerHTML = `


            <span>


            <strong>

            ${item.nome}

            </strong>


            <br>


            Roleta ${item.roleta}


            </span>


            `;



            listaHistorico.appendChild(li);



        });



    }









    function editarNome(index){



        const lista = pegarLista();



        const novoNome = prompt(

            "Editar participante:",

            lista[index]

        );





        if(

            novoNome &&

            novoNome.trim() !== ""

        ){



            lista[index] =

            novoNome.trim();



            atualizar();



        }



    }









    function removerNome(nome, numero){



        if(!removerVencedor.checked)

        return;





        let lista =



        numero === 1

        ?

        nomesRoleta1

        :

        nomesRoleta2;





        const index =

        lista.indexOf(nome);





        if(index >= 0){



            lista.splice(

                index,

                1

            );



        }





        atualizar();



    }
        btnSom.onclick = ()=>{


        somAtivo = !somAtivo;



        if(typeof audioManager !== "undefined"){


            audioManager.mutar(!somAtivo);


        }




        btnSom.innerText = somAtivo

        ? "🔊 Som ligado"

        : "🔇 Som desligado";



    };









    btnAdicionar.onclick = ()=>{


        const nome =

        inputNome.value.trim();





        if(nome === "")

        return;





        if(roletaSelecionada === 1){



            nomesRoleta1.push(nome);



        }

        else{



            nomesRoleta2.push(nome);



        }





        inputNome.value = "";



        atualizar();



    };









    inputNome.onkeydown = e=>{


        if(e.key === "Enter"){


            btnAdicionar.click();


        }


    };









    listaParticipantes.onclick = e=>{



        const index =

        e.target.dataset.index;







        if(

        e.target.classList.contains(

            "editar"

        )

        ){



            editarNome(

                Number(index)

            );



        }







        if(

        e.target.classList.contains(

            "remover"

        )

        ){



            pegarLista()

            .splice(

                Number(index),

                1

            );





            atualizar();



        }



    };









    btnLimpar.onclick = ()=>{



        if(roletaSelecionada === 1){



            nomesRoleta1 = [];



        }

        else{



            nomesRoleta2 = [];



        }





        atualizar();



    };









    selecionarRoleta1.onclick = ()=>{



        roletaSelecionada = 1;





        selecionarRoleta1.classList.add(

            "roleta-selecionada"

        );





        selecionarRoleta2.classList.remove(

            "roleta-selecionada"

        );





        atualizar();



    };









    selecionarRoleta2.onclick = ()=>{



        roletaSelecionada = 2;





        selecionarRoleta2.classList.add(

            "roleta-selecionada"

        );





        selecionarRoleta1.classList.remove(

            "roleta-selecionada"

        );





        atualizar();



    };
        btnGirar1.onclick = ()=>{


        tocarGiro();




        manager.girar(

            "roletaCanvas1",


            vencedor=>{





                mostrarVencedor(

                    vencedor,

                    1

                );





                adicionarHistorico(

                    vencedor,

                    1

                );





                removerNome(

                    vencedor,

                    1

                );





                tocarVencedor();





                soltarConfete();



            }



        );



    };









    btnGirar2.onclick = ()=>{


        tocarGiro();




        manager.girar(

            "roletaCanvas2",


            vencedor=>{





                mostrarVencedor(

                    vencedor,

                    2

                );





                adicionarHistorico(

                    vencedor,

                    2

                );





                removerNome(

                    vencedor,

                    2

                );





                tocarVencedor();





                soltarConfete();



            }



        );



    };









    btnLimparHistorico.onclick = ()=>{


        historico = [];


        renderHistorico();



    };









    atualizar();



});