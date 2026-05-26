

const lista = document.querySelector('.lista-mangas')




const mangas = JSON.parse(localStorage.getItem('mangas')) ||[
    {
        nome: 'Fire Punch',
        volumes: 8,
        imagem: 'imagens/firepunch.jpg'
    },

    {
        nome: 'Tokyo Ghoul',
        volumes: 14,
        imagem: 'imagens/tokyoghoul.jpg'
    },

    {
        nome: 'DanDaDan',
        volumes: 23,
        imagem: 'imagens/dandadan.jpg',
    },
    {
        nome: 'Frieren e a Jornada para o Além',
        volumes: 14,
        imagem: 'imagens/frieren.jpg'
    },

    {
        nome: 'Atelier of Witch Hat',
        volumes: 14,
        imagem: 'imagens/atelier.jpg'
    },

]
console.log(mangas)


const inputNome = document.querySelector('#nome')
const inputVolume = document.querySelector('#volumes')
const botao = document.querySelector('#botao')
const inputImagem = document.querySelector('#imagem')



botao.addEventListener('click',function(){

    if(inputNome.value === null || inputVolume.value === null || inputImagem.value === null){
            
        alert('preencha todos os campos')
            return
            
    }

    const novoManga = {
        nome: inputNome.value,
        volumes: inputVolume.value,
        imagem: inputImagem.value

    }

    mangas.push(novoManga);
    localStorage.setItem('mangas', JSON.stringify(mangas));
    renderizarMangas();
    inputNome.value = ''
    inputVolume.value = ''  
    inputImagem.value = ''
    
})

renderizarMangas();
function renderizarMangas(){

    lista.innerHTML = ''

    mangas.forEach(function(manga){

        lista.innerHTML += `
        
            <div class='card'>

                <img src='${manga.imagem}'>

                <h2>${manga.nome}</h2>

                <p>${manga.volumes} volumes</p>

            </div>
        
        `

    })

}






