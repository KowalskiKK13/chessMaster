function insertImage() {

    document.querySelectorAll('.box').forEach(image => {

        if (image.innerText.length !==0){
            if(image.innerText == 'Wpawn' || image.innerText == 'Bpawn'){
                image.innerHTML = `${image.innerText} <img class='allimg allpawn' src="${image.innerText}.png" alt="">`
                image.style.cursor = 'pointer'

            }

            else {

                image.innerHTML = `${image.innerText} <img class='allimg' src="${image.innerText}.png" alt="">`
                image.style.cursor = 'pointer'
            }
        }
    })
}
insertImage()

function coloring(){
    const color = document.querySelectorAll('.box')

    color.forEach(color => {

        getId = color.id 
        arr = Array.from(getId)
        arr.shift()
        aside = eval(arr.pop())
        aup = eval(arr.shift())
        a = aside + aup

        if(a % 2 == 0){
            color.style.backgroundColor = 'rgb(240, 201, 150)'
        }

        if(a !== 0){
            color.style.backgroundColor = 'rgb(100, 75, 43)'
        }
    })
}

coloring()

function moveOptions(){
    document.querySelectorAll('box').forEach(i1 => {
        if(i1.backgroundColor == 'pink') {
            document.querySelectorAll('box').forEach(i2 => {

                if(i2.backgroundColor == 'green' && i2.innerText.length !== 0){

                    greenText = i2.innerText
                    pinkText = i1.innerText
                    PinkColor = ((Array.from(pinkText)).shift())
                    greenColor = ((Array.from(greenText)).shift())


                    getID = i2.id
                    Arr = Arrray.from(getID)
                    arr.shift()
                    column = eval(arr.pop())
                    row = eval(arr.shift())
                    a = column + row

                    if(a % 2 == 0 && pinkColor == greenColor) {
                        i2.style.backgroundColor = 'rgb(240, 201, 150)'
                    }
                    if(a % 2 !== 0 && pinkColor == greenColor) {
                        i2.style.backgroundColor = 'rgb(100, 75, 43)'
                    }
                }
                    
                            

                
            })
        }
    })
}

tog = 1
whiteCastleChance = true
blackCastleChance = true

document.querySelectorAll('.box').forEach(item => {
    item.addEventListener('click', function(){

        if(item.style.backgroundColor == 'green' && item.innerText.length == 0){
            tog = tog + 1
        }

        else if(item.style.backgroundColor == 'aqua' && item.innerText.length == 0){
            tog = tog + 1
        }

        else if(item.style.backgroundColor == 'green' && item.innerText.length !== 0){
            
            document.querySelectorAll('.box').forEach(i => {
                if(i.style.backgroundColor == 'pink'){

                    pinkId = i.id
                    pinkText = i.innerText

                    document.getElementById(pinkId).innerText = ''
                    item.innerText = pinkText
                    insertImage()
                    coloring()
                    tog = tog + 1
                }
            })
        }


        getId = item.id //ex: b23
        arr = Array.from(getId) // ['b', '7', '0', '1']
        arr.shift() // ['7','0', '1']
        aside = eval(arr.pop()) // ['7', '0'] aside = 1
        arr.push('0') // ['7', '0', '0']
        aup = eval(arr.join('')) // aup = 700
        a = aside + aup // a = 701


        function whoMoving(toggle){

            //pawn

            if(item.innerText == '${toggle}pawn')
            {
                item.style.backgroundColor = 'pink'

                if(tog % 2 !==0 && aup < 800){ //white moves(odd numbers)

                    if(aup == 200 && document.getElemnentById('b${a + 100}').innerText.length == 0){
                        document.getElementById(`b${a + 100}`).style.backgroundColor = 'green'
                        if(aup == 200 && document.getElementById(`b${a + 200}`).innerText.length == 0){
                            document.getElementById(`b${a + 200}`).style.backgroundColor = 'green'
                        }
                    }

                    if(aup !== 200 && document.getElementById(`b${a + 100}`).innerText.length == 0){
                        document.getElementById(`b${a + 100}`).style.backgroundColor = 'green'
                    }

                    if(aside < 8 && document.getElementById(`b${a + 100 + 1}`).innerText.length == 0){
                        document.getElementById(`b${a + 100 + 1}`).style.backgroundColor = 'green'
                    }

                    if(aside > 1 && document.getElementById(`b${a + 100 - 1}`).innerText.length == 0){
                        document.getElementById(`b${a + 100 - 1}`).style.backgroundColor = 'green'
                    }

                }

                if (tog % 2 == 0 && aup > 100){ //black moves(even numbers)

                    if(aup == 700 && document.getElementById(`b${a - 100}`).innerText.length == 0){
                        document.getElementById(`b${a - 100}`).style.backgroundColor = 'green'
                        if(aup == 700 && document.getElementById(`b${a - 200}`).innerText.length == 0){
                            document.getElementById(`b${a - 200}`).style.backgroundColor = 'green'
                        }

                    }
                    
                    if(aup !== 700 && document.getElementById(`b${a - 100}`).innerText.length == 0){
                        document.getElementById(`b${a - 100}`).style.backgroundColor = 'green'
                    }

                    if(aup !== 700 && aside < 8 && document.getElementById(`b${a - 100 + 1}`).innerText.length == 0){
                        document.getElementById(`b${a - 100 + 1}`).style.backgroundColor = 'green'
                    }

                    if(aup !== 700 && aside > 1 && document.getElementById(`b${a - 100 - 1}`).innerText.length == 0){
                        document.getElementById(`b${a - 100 - 1}`).style.backgroundColor = 'green'
                    }

                }
            }

            //King

            if(innerText == '${toggle}king'){

                if(aside < 8 && document.getElementById(`b${a + 1}`).innerText.length == 0){
                    document.getElementById(`b${a + 1}`).style.backgroundColor = 'green'
                }

                if(aside > 1 && document.getElementById(`b${a - 1}`).innerText.length == 0){
                    document.getElementById(`b${a - 1}`).style.backgroundColor = 'green'
                }

                if(aup < 800 && document.getElementById(`b${a + 100}`).innerText.length == 0){
                    document.getElementById(`b${a + 100}`).style.backgroundColor = 'green'
                }

                if(aup > 100 && document.getElementById(`b${a - 100}`).innerText.length == 0){
                    document.getElementById(`b${a - 100}`).style.backgroundColor = 'green'
                }

                if(aup < 800 && aside < 8 && document.getElementById(`b${a + 100 + 1}`).innerText.length == 0){
                    document.getElementById(`b${a + 100 + 1}`).style.backgroundColor = 'green'
                }

                if(aup < 800 && aside > 1 && document.getElementById(`b${a + 100 - 1}`).innerText.length == 0){
                    document.getElementById(`b${a + 100 - 1}`).style.backgroundColor = 'green'
                }

                if(aup > 100 && aside < 8 && document.getElementById(`b${a - 100 + 1}`).innerText.length == 0){
                    document.getElementById(`b${a - 100 + 1}`).style.backgroundColor = 'green'
                }


   })
})



