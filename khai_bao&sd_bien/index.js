/* Bài 1
let i = 10;
let f = 20.5;
let b = true;
let s = "Hà Nội";

document.write("i = " + i);
document.write("<br/>");
document.write("f = " + f);
document.write("<br/>");
document.write("b = " + b);
document.write("<br/>");
document.write("s = " + s);
*/
/* Bài 2
let width = 20;
let height = 30;
let area = width * height;

document.write("Diện tích hình chữ nhật là: " + area);

 */

let a = +prompt("Hãy nhập số a: " );
let b = +prompt("Hãy nhập số b: ");

if (b === 0) {
    alert("Không thể chia cho 0!")
}else {
    if(a%b === 0){
        alert(a + " là bội số của " + b);
    }else {
        alert(a + " không là bội số của " + b);
    }
}