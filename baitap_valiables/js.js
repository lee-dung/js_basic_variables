
//bai 1
/*
let physics = +prompt("Hãy nhập điểm của môn Vật Lý: ");
let chemistry = +prompt("Hãy nhập điểm của môn Hóa Học: ");
let biology = +prompt("Hãy nhập điểm của môn Sinh Học: ");

let sum = physics+chemistry+biology;
let average = sum / 3;

document.write("Điểm tổng của các môn vừa nhập là: " + sum);
document.write("<br>");
document.write("Điểm trung bình là: " + average.toFixed(2) );

 */
//bai 2
/*
let celsius = + prompt("Hãy nhập nhiệt độ (°C): ");
let fahrenheit = (9*celsius)/5 + 32;

document.write("Nhiệt độ sau khi chuyển sang °F là: " + fahrenheit);

 */
//bai 3 + 4

let r = +prompt("Hãy nhập bán kính: ");
let c = 2*r*Math.PI;
let s = r*r*Math.PI;

document.write("Chu vi của hình tròn là: " + c.toFixed(2));
document.write("<br>");
document.write("Diện tích của hình tròn là: " + s.toFixed(2));
