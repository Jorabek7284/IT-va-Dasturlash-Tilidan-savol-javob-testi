// let soat1 = document.querySelector('.soat1')
// let minut = document.querySelector('.minut')
// let sekund = document.querySelector('.sekund')
// let kun = document.querySelector('.kun')
// let oy = document.querySelector('.oy')
// let yil = document.querySelector('.yil')


// setInterval(() => {
//     let sana = new Date()

//     let s1 = sana.getHours()
//     let m1 = sana.getMinutes()
//     let s2 = sana.getSeconds() < 10 ? '0' + sana.getSeconds() : sana.getSeconds()
//     soat1.innerHTML = s1
//     minut.innerHTML = m1
//     sekund.innerHTML = s2

//     kun.innerHTML = sana.getDate()
//     oy.innerHTML = sana.getMonth() + 1
//     yil.innerHTML = sana.getFullYear()
// }, 1000)


let bt = document.querySelector('.bt')
let w1 = document.querySelector('.w1')
let son = 60
let bosh;
let tugadi = document.querySelector('.tugadi')
bt.onclick = function() {
    let sanoq = setInterval(() => {
        son--
        w1.innerHTML = son
    }, 1000)

    bosh = sanoq
    let stop = setTimeout(() => {
    tugadi.style.display = 'block'
}, 60000)
}






let btn = document.querySelector('.btn')
btn.onclick = function() {
    let ball = 0


    let a1 = document.querySelector('.a1:checked')
    let b1 = document.querySelector('.b1:checked')
    let d1 = document.querySelector('.d1:checked')
    let s1 = document.querySelector('.s1:checked')
    let e1 = document.querySelector('.e1:checked')
    let r1 = document.querySelector('.r1:checked')
    let t1 = document.querySelector('.t1:checked')
    let y1 = document.querySelector('.y1:checked')
    let u1 = document.querySelector('.u1:checked')
    let i1 = document.querySelector('.i1:checked')

    if(a1) {
        ball += Number(a1.value)
    }
    if(b1) {
        ball += Number(b1.value)
    }
    if(d1) {
        ball += Number(d1.value)
    }
    if(s1) {
        ball += Number(s1.value)
    }
    if(e1) {
        ball += Number(e1.value)
    }
    if(r1) {
        ball += Number(r1.value)
    }
    if(t1) {
        ball += Number(t1.value)
    }
    if(y1) {
        ball += Number(y1.value)
    }
    if(u1) {
        ball += Number(u1.value)
    }
    if(i1) {
        ball += Number(i1.value)
    }


    document.querySelector('.res').innerHTML = `
    Sizning balingiz:
    ${ball}
    `
}