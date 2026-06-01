function switchAdminPage(pageId) {
    let pages = document.querySelectorAll('.admin-page');
    pages.forEach(function (p) { p.classList.remove('active'); });
    let navs = document.querySelectorAll('.sidebar-menu a');
    navs.forEach(function (n) { n.classList.remove('active'); });
    document.getElementById(pageId).classList.add('active');
    let btn = document.getElementById('nav-' + pageId);
    if (btn) { btn.classList.add('active'); }
    updateStatsAndTables();
}
function updateStatsAndTables() {
    let str = localStorage.getItem('sonic_games') || '[]';
    let games = JSON.parse(str);
    document.getElementById('stat-total-games').innerText = games.length;
    let tbody = document.getElementById('admin-table-body');
    tbody.innerHTML = '';
    games.forEach(function (g) {
        let tr = document.createElement('tr');
        let html = '';
        html += '<td style="font-weight: 900;">' + g.id + '</td>';
        html += '<td><img class="admin-img" src="' + g.image + '"></td>';
        html += '<td style="font-weight: 900;">' + g.title + '</td>';
        html += '<td style="font-weight: 900; font-family: Times New Roman;">' + g.desc + '</td>';
        html += '<td>';
        html += '  <button class="btn btn-edit" onclick="openEditForm(' + g.id + ')">Sửa</button>';
        html += '  <button class="btn btn-danger" onclick="deleteGame(' + g.id + ')">Xóa</button>';
        html += '</td>';
        tr.innerHTML = html;
        tbody.appendChild(tr);
    });
}
function openAddForm() {
    document.getElementById('form-page-title').innerText = "Thêm Trò Chơi Mới";
    document.getElementById('form-game-id').value = "";
    document.getElementById('sonic-game-form').reset();
    switchAdminPage('form-page');
}
function openEditForm(id) {
    document.getElementById('form-page-title').innerText = "Sửa Thông Tin Game";
    let str = localStorage.getItem('sonic_games') || '[]';
    let games = JSON.parse(str);
    let g = games.find(function (item) { return item.id === id; });
    if (g) {
        document.getElementById('form-game-id').value = g.id;
        document.getElementById('form-game-title').value = g.title;
        document.getElementById('form-game-image').value = g.image || "";
        document.getElementById('form-game-desc').value = g.desc;
        switchAdminPage('form-page');
    }
}
function saveGameData(event) {
    event.preventDefault();
    let idVal = document.getElementById('form-game-id').value;
    let titleVal = document.getElementById('form-game-title').value;
    let imageVal = document.getElementById('form-game-image').value;
    let descVal = document.getElementById('form-game-desc').value;
    let str = localStorage.getItem('sonic_games') || '[]';
    let games = JSON.parse(str);
    if (imageVal.trim() === "") {
        imageVal = "nocookie.net";
    }
    if (idVal === "") {
        let newId = games.length > 0 ? Math.max(...games.map(function (item) { return item.id; })) + 1 : 1;
        games.push({ id: newId, title: titleVal, image: imageVal, desc: descVal });
        alert("Thêm thành công!");
    } else {
        let id = parseInt(idVal);
        games = games.map(function (item) {
            return item.id === id ? { id: id, title: titleVal, image: imageVal, desc: descVal } : item;
        });
        alert("Đã sửa!");
    }
    localStorage.setItem('sonic_games', JSON.stringify(games));
    switchAdminPage('manage-page');
}
function deleteGame(id) {
    if (confirm("Bạn muốn xóa game này?")) {
        let str = localStorage.getItem('sonic_games') || '[]';
        let games = JSON.parse(str);
        games = games.filter(function (item) { return item.id !== id; });
        localStorage.setItem('sonic_games', JSON.stringify(games));
        updateStatsAndTables();
    }
}
updateStatsAndTables();