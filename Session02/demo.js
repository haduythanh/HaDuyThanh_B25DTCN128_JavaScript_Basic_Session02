// su khac nhau giua toan tu so sanh: == va ===
// toan tu == se so sanh tuong doi: chi so sanh gia tri, khong quan tam den kieu du lieu (han che)
// toan tu === se so sanh tuyet doi: chi so sanh ca gia tri va kieu du lieu cua mot bien (nen dung)
const variable_1 = 10;
const variable_2 = "10";

console.log("Su khac nhau khi dung ==", variable_1 ==  variable_2);
console.log("Su khac nhau khi dung ===", variable_1 ===  variable_2);

// su khac nhau giua toan tu so sanh: != va !==

console.log("khac nhau voi toan tu != ", variable_1 != variable_2);
// logic kiem tra voi !=
// 1. so sanh gia tri cua 2 bien (khong quan tam kieu du lieu) => luc nay ket qua true
// 2. phu dinh lai ket qua tren: !true => flase
console.log("khac nhau voi toan tu !== ", variable_1 !== variable_2);
// logic kiem tra voi !==
// 1. so sanh gia tri va kieu du lieu cua 2 bien => luc nay ket qua la false
// 2. phu dinh lai ket qua tren !false => true

// Toan tu logic (&& - AND || - OR)
// 1. Toan tu AND : logic xu ly duyet tu ben trai qua phai, neu khoi ben trai dung thi tiep tuc duyet,
// duyet den luc nao ket thucs thi tra ve khoi cuoi cung

const statement_1 = 5 > 2 && 10 > 5  && 0 && 10 && 5;
console.log("Result_1: ", statement_1);

// 2.Toan tu OR: Logic xu ly duyet tu trai qua phai neu chi can 1 dieu kien dung thi se lay chinh khoi do

const statement_2 = null || undefined || NaN || "" || 0;
console.log("Result_2: ", statement_2);

// cau lenh re nhanh
// 1. neu co 1 dieu kien
const myAge = 17;

if (myAge >= 18){
    console.log("Du tuoi lai xe!");
}

// 2. neu co 2 dieu kien
if (myAge >= 18){
    console.log("Du tuoi lai xe!");
} else {
    console.log("Chua du tuoi thi lai xe!");
    
}

// 3. neu co tu 2 dieu kien tro len, va dieu kien phai nam trong khoang
// if () {}
// } else if () {}
// else {}

// 4. su dung switch case : su dung toan tu so sanh tuyet doi ===
// thuong duoc su dung trong truong hop
// bo dieu kien la pheo so sanh bien voi 1 tap hop gia tri
// Bai toan: nhap vao so de in ra thu trong tuan
const day = 3;

switch (day) {
    case 2:
        console.log("Thu 2");
        break;
    case 3:
        console.log("Thu 3");
        break;
    case 4:
        console.log("Thu 4");
        break;
    case 5:
        console.log("Thu 5");
        break;
    case 6:
        console.log("Thu 6");
        break;
    case 7:
        console.log("Thu 7");
        break;
    case 8:
        console.log("Chu nhat");
        break;
    default:
        console.log("Khong hop le");
        break;
}

// In ra ten quyen: cho cac quyen sau bao gom: admin(quan tri vien), user(nguoi dung), customer(khach hang), employee(nhan vien)
const role = "admin";

switch (role) {
    case 'admin':
        console.log("quan tri vien");
        break;
    case 'user':
        console.log("nguoi dung");
        break;
    case 'customer':
        console.log("khach hang");
        break;
    case 'employee':
        console.log("nhan vien");
        break;
    default:
        console.log("khong hop le!");
        break;
}
