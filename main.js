const form = document.getElementById('form');
let clients = [];
let telClients = [];
let lines = '';

function addLine() {
    const nameClient = document.getElementById('name');
    const telClient = document.getElementById('tel');
    const message = document.querySelector('p');

    if (clients.includes(nameClient.value)) {
        const messageError = `O cliente <b>${nameClient.value}</b> ja foi <b>cadastrado</b>.`;
        message.innerHTML = messageError;
        message.style.display = 'block';
        message.style.backgroundColor = 'rgb(203, 109, 109)'
    } else {
        const messageSuccess = 'Cliente <b>cadastrado</b> com <b>sucesso!</b>';
        message.innerHTML = messageSuccess;
        message.style.display = 'block';
        message.style.backgroundColor = 'rgb(169, 215, 169)'
        clients.push(nameClient.value)
        telClients.push(telClient.value)

        let line = '<tr>';
            line += `<td>${nameClient.value}</td>`;
            line += `<td>${telClient.value}</td>`;
            line += `</tr>`;

            lines += line;
    }

    nameClient.value = '';
    telClient.value = '';
}

function updateTable() {
    const bodyTable = document.querySelector('tbody');
    bodyTable.innerHTML = lines;
}

form.addEventListener('submit', function(e) {
    e.preventDefault();

    addLine();
    updateTable();
})