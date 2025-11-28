// function btnclick(val) {
//     document.getElementById("screen").value+=val
// }

// function btnclr() {
//     document.getElementById("screen").value=''
// }

// function btneql(){
//     var text = document.getElementById("screen").value
//     var result = eval(text)
//     document.getElementById("screen").value = result
// }

let num1 = 0
let opr, result
let checkvalue = true

function btnclick(num) {
    if (checkvalue) {
        document.getElementById("screen").value += num
    } else {
        // document.getElementById("screen").value = ''
        document.getElementById("screen").value = num
        checkvalue = true
    }
}

function btnclr() {
    document.getElementById("screen").value = ''
}

function btneql() {
    result = operation(document.getElementById("screen").value)
    document.getElementById("screen").value = result
}

function btnopr(op) {
    num1 = document.getElementById("screen").value
    opr = op
    checkvalue = false
}

function operation(n2) {
    if (opr == '+'){
        return num1 + n2
    } else if (opr == '-'){
        return num1 - n2
    } else if (opr == '*') {
        return num1 * n2
    }else {
        return num1 / n2
    }
}