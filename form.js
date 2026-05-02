const TOKEN = '8448811203:AAFk7tDhv5YPhnkW4-tHNi7OGjZ403ph47U';
const CHAT_ID = '-4904966868';
const URL_API = `https://api.telegram.org/bot${TOKEN}/sendMessage`;


let forma = document.querySelector('.forma');
forma.addEventListener('submit',submit);

function submit(e){
     e.preventDefault();
    let message = "Zayavka Sayta\n" + "Ф.И.О." + this.name.value + '\n' + 
    'Номер телефона :' + this.phone.value + "EMAIL" + this.email.value;
    console.log(message)
    fetch(URL_API, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            parse_mode: 'html',
            text: message,
        })
    })
    .then((res) => {
        if (!res.ok) {
            throw new Error('Ошибка HTTP: ' + res.status);
        }
        return res.json();
    })
    .then((data) => {
        succes.classList.remove('disp');
    })
    .catch((err) => {
        console.warn(err);
    })
    .finally(() => {
        console.log('Скрипт выполнен');
    });


}


