function obliczStatystyki(przedmiot, ...oceny) {
    if (oceny.length === 0) {
        return {
            przedmiot,
            liczbaOcen: 0,
            srednia: 0,
            najwyzsza: null,
            najnizsza: null
        };
    }

    const suma = oceny.reduce((acc, curr) => acc + curr, 0);
    const srednia = parseFloat((suma / oceny.length).toFixed(2));
    const najwyzsza = Math.max(...oceny);
    const najnizsza = Math.min(...oceny);

    return {
        przedmiot,
        liczbaOcen: oceny.length,
        srednia,
        najwyzsza,
        najnizsza
    };
}

const statystyki = obliczStatystyki('Matematyka', 4, 5, 3, 5, 4, 4);
console.log(statystyki);




function wyslijPowiadomienie(typ, priorytet, ...odbiorcy) {
    const liczbaOdbiorcow = odbiorcy.length;

    console.log(
        `Wysyłanie powiadomienia ${typ.toUpperCase()} z priorytetem ${priorytet.toUpperCase()} do ${liczbaOdbiorcow} odbiorców`
    );

    return {
        typ: typ,
        priorytet: priorytet,
        liczbaOdbiorcow: liczbaOdbiorcow,
        sukces: true
    };
}

const wynik = wyslijPowiadomienie(
    'email',
    'wysoki',
    'kawka@mejlowy.com',
    'anna@dymiaca.com',
    'piotr@trzepaczka.com'
);

console.log(wynik);