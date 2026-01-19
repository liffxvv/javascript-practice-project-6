let array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]

let even = []

let odd = []

for (let i = 1; i <= array.length; i++) {
    if(i % 2 == 0) {
       even.push(i) 
    }else {
        odd.push(i)
    }
}

console.log(even,odd);

//====================================================//

let info = []

for (let i = 0; i < Infinity; i++) {
    let comm = prompt("введите команду и объект через запятую")
    let part = comm.split(', ');
    let opp = part[0]
    let text = part[1]
    if (opp === 'add') {
        info.push(text)
    } else if (opp === 'del') {
        for (let it = 0; it < info.length; it++) {
            info[it] == text ? info.splice(it, 1) : ''
        }
    } else if (opp === 'stop') {
        break
    }
    console.log(info);
}

