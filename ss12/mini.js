let warriors = [
{ id: "W001", name: "Musashi", class: "Samurai", attack: 85, defense: 60 },
{ id: "W002", name: "Ragnar", class: "Viking", attack: 92, defense: 70 },
{ id: "W003", name: "Spartacus", class: "Gladiator", attack: 80, defense: 65 },
{ id: "W004", name: "Lancelot", class: "Knight", attack: 75, defense: 85 },
{ id: "W005", name: "Leonidas", class: "Spartan", attack: 88, defense: 72 }
];

let choice = 0;

//case 1
 function watch() {
    warriors.forEach(k => {
            console.log(`[${k.id}] ${k.name}  ${k.class} ${k.attack} ${k.defense}`);
            }); 
        };

//case 2
function addWarrior(guild, warrior) {
    const { id, name, attack, defense, class: warriorClass } = warrior;
    const validClasses = ['Samurai', 'Viking', 'Gladiator', 'Ninja', 'Knight', 'Spartan'];

    const idExists = guild.some(w => w.id === id);
    if (idExists) {
        console.log("ID chiến binh đã tồn tại trong guild.");
        return;
    }

    const nameExists = guild.some(w => w.name.toLowerCase() === name.toLowerCase());
    if (nameExists) {
        console.log("tên chiến binh đã tồn tại");
        return;
    }

    if (typeof attack !== "number" || attack < 1 || attack > 100) {
        console.log("chỉ số tấn công không hợp lệ");
        return;
    }

    if (typeof defense !== "number" || defense < 0) {
        console.log("Chỉ số phòng thủ không hợp lệ");
        return;
    }

    if (!validClasses.includes(warriorClass)) {
        console.log("Class của chiến binh không hợp lệ");
        return;
    }

    guild.push(warrior);
    console.log(`Đã thêm chiến binh: ${name} vào guild!`);
}


//case 3
function dele (){
    let nameDe = prompt("Nhập tên chiến binh muốn xóa");

    let search = warriors.findsearch(w => w.name.toLowerCase() === nameDe.toLowerCase());

    if(search === -1){
        console.log(`Chiến binh ${nameDe} không có trong guild`);
        return;
    }

    let confirmDe = prompt(`Bạn có chắc muốn xóa chiến binh ${nameDe} không (yes/no):`);

    if(confirmDe.toLowerCase() === "yes"){
        warriors.splice(search,1);
        console.log(`Đã xóa chiến binh ${nameDe} khỏi guild`);
    }else{
        console("Đã hủy thao tác xóa!");
    }
}

// case 4
function updateInf() {
    let nameUp = prompt("Nhập tên chiến binh muốn cập nhập:");

    let searchUp = warriors.findsearchUp(k => k.name.toLowerCase() === nameUp.toLowerCase());

    if(searchUp === -1){
        console.log(`Chiến binh ${nameUp} không có trong guild`);
        return;
    }

    let newAt = +prompt("Nhập Attack mới:",searchUp.attack);
    let newDe = +prompt("Nhập Defense mới:",searchUp.defense);

    if(newAt < 1 || newAt > 100 || isNaN(newAt)){
        console.log("Chỉ số Attack mới không hợp lệ!");
        return;
    }

    if(newAt < 0 || isNaN(newDe)){
        console.log("Chỉ số Defense mới không hợp lê!");
        return;
    }

    searchUp.attack = newAt;
    searchUp.defense =newDe;

    console.log(`Đã cập nhập chiến binh ${nameUp}`);
}

//case 5
function search() {
    let keyword = prompt("Nhập tên hoặc class chiến binh muốn tìm:");

    keyword = keyword.toLowerCase();

    let result = warriors.filter(w =>
        w.name.toLowerCase().includes(keyword) ||
        w.class.toLowerCase().includes(keyword)
    );

    if (result.length === 0) {
        console.log(`Không tìm thấy chiến binh nào với từ khóa '${keyword}'.`);
        return;
    }

    console.table(result);
}
//case 6
function totalPower() {
    let totalAttack = 0;
    let totalDefense = 0;

    warriors.forEach(w => {
        totalAttack += w.attack;
        totalDefense += w.defense;
    });

    console.log(
        `Tổng sức mạnh guild hiện tại: Tổng attack: ${totalAttack} | Tổng defense: ${totalDefense}`
    );
}

// case 7
function sortWarriors() {
    let choice = prompt(`
        Chọn kiểu sắp xếp:
        1. Tăng dần theo attack
        2. Giảm dần theo attack
    `);

    if (choice === "1") {
        warriors.sort((a, b) => a.attack - b.attack);
        console.log("Danh sách chiến binh (tăng dần theo attack):");
        console.table(warriors);

    } else if (choice === "2") {
        warriors.sort((a, b) => b.attack - a.attack);
        console.log("Danh sách chiến binh (giảm dần theo attack):");
        console.table(warriors);

    } else {
        console.log("Lựa chọn không hợp lệ!");
    }
}

//case 8
function checkClassBalance() {
    const validClasses = ['Samurai', 'Viking', 'Gladiator', 'Ninja', 'Knight', 'Spartan'];
    let classCount = {
        Samurai: 0,
        Viking: 0,
        Gladiator: 0,
        Ninja: 0,
        Knight: 0,
        Spartan: 0
    };

    warriors.forEach(w => {
        if (classCount[w.class] !== undefined) {
            classCount[w.class]++;
        }
    });

    console.log("===== BÁO CÁO PHÂN BỔ CLASS TRONG GUILD =====");

    for (let cls of validClasses) {
        console.log(`${cls}: ${classCount[cls]} chiến binh`);
    }

    const total = warriors.length;

    for (let cls of validClasses) {
        if (classCount[cls] / total >= 0.5) {
            console.log(
                ` Cảnh báo: Guild thiên về class ${cls} quá nhiều (${classCount[cls]} chiến binh), dễ bị khắc chế bởi các class đối lập!`
            );
        }
    }

    let numberOfClasses = validClasses.filter(cls => classCount[cls] > 0).length;

    if (numberOfClasses < 3) {
        console.log(" Guild thiếu đa dạng class! Nên tuyển thêm các class khác để cân bằng đội hình.");
    } else if (numberOfClasses >= 4) {
        console.log(" Guild khá cân bằng về class! Coverage tốt, sẵn sàng cho trận chiến lớn.");
    }
}

//case 9
do{
    choice = +prompt(`
        ANCIENT WARRIORS GUILD - QUAN LÝ GUILD
        1. Hiển thị danh sách chiến binh hiện tại
        2. Thêm chiến binh mới
        3. Xóa chiến binh
        4. Cập nhật thông tin chiến binh
        5. Tìm kiếm chiến binh (theo tên hoac class)
        6. Tính tổng sức mạnh guild (attack + defense)
        7. Sắp xếp danh sách theo attack
        8. Kiểm tra độ cân bằng guild theo class
        9. Mô phỏng trận chiến 1v1
        0. Thoát chương trình
    `);

    switch (choice) {
        case 1: watch(); 
        break;
        case 2:
            let id = prompt("Nhập ID:");
            let name = prompt("Nhập tên:");
            let className = prompt("Nhập class:");
            let at = +prompt("Nhập attack:");
            let de = +prompt("Nhập defense:");
            addWarrior(warriors, { id, name, class: className, attack: at, defense: de });
            break;
        case 3: dele(); break;
        case 4: updateInf(); break;
        case 5: search(); break;
        case 6: totalPower(); break;
        case 7: sortWarriors(); break;
        case 8: checkClassBalance(); break;
        case 9:break;
        case 0: alert("Đã thoát chương trình!"); break;
        default: alert("Lựa chọn không hợp lệ!");
    }
} while (choice !== 0);