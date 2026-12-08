
/* Variáveis */
const elementos_quevaoparticipar =
    document.querySelectorAll('.movimentando');

const quantidade_cards = elementos_quevaoparticipar.length;

const largura_card = 288;
const margem_card = 128;
const passo_card = largura_card + margem_card;

const distancia_deslize = quantidade_cards * passo_card;

let movimento = 0;
const vel_deslize = 0.2;


/* Funções */
function loopcard() {

    movimento += vel_deslize;

    elementos_quevaoparticipar.forEach((elemento, index) => {

        const posicao_inicial = index * passo_card;

        // Mantém a posição dentro do ciclo
        const movimento_cards =
            ((posicao_inicial - movimento) % distancia_deslize
            + distancia_deslize) % distancia_deslize;

        elemento.style.transform =
            `translateX(${movimento_cards}px)`;

    });

    requestAnimationFrame(loopcard);
}

loopcard();
