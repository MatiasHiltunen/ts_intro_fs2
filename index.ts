
// TypeScript osaa päätellä Object-literaalin perusteella 
// muuttujaan asetettavan tietotyypin automaattisesti
const user = {
    name: "Testaaja",
    age: 35,
    password: "salasana123"
}

// Esimerkissä Credentials objektia käytetään login-funktion parametrien vastaanottamisessa
type Credentials = {
    name: string
    password: string
}

// Kirjautumisdata 
type LoginData = {
    name: string
    age: number
}

function login(credentials: Credentials): LoginData {

    /* 
        
        Kun arvot muuttujissa ovat virheelliset:

        "pena" !== "Testaaja" || "salasana" !== "salasana123" 
        --> Koko looginen vertailu arvioituu true:ksi
        --> Koodi suorittuu if-blokissa ja heittää virheen Guard Clausessa
        --> Funktion suorittaminen pysähtyy "virheeseen"
        
        Ja kun arvot muuttujissa vastaa kuvitteellisen tietokannan oikeita arvoja:

        "Testaaja" !== "Testaaja" || "salasana123" !== "salasana123"
        --> Koko looginen vertailu arvioituu (evaluates) false:ksi
        --> Koodi hyppää if-blokin 
        --> Kuvitteellinen käyttäjän sisäänkirjaaminen onnistuu, ei virhettä
        
    */

    if (credentials.name !== user.name || credentials.password !== user.password) {
        // Käy
        throw new Error("Tarkista käyttäjänimi ja salasana")
    }

    return {
        name: user.name,
        age: user.age
    }

}


// Try-Catch blokissa voidaan javaScriptin 
// natiivivirheet (throw ...) napata kiinni suoritettavasta koodista
// ja käsitellä ne ilman että koko ohjelma kaatuu
try {

    // Jos 'throw' suorittuu login-funktiossa, koodin suorittuminen jatkuu välittömästi
    // catch-blokissa
    const user2 = login({
        name: "pena",
        password: "salasana123"
    })

    console.log("Kirjautuminen onnistui", user2)

} catch (error) {
    console.log("Tapahtui virhe:", error)
}

const userDataFromLogin = login({
    name: "Testaaja",
    password: "salasana123"
})

console.log(userDataFromLogin)

/* 
Tämän esimerkin koodin suorittamisessa konsoliin pitäisi tulostua:

Tapahtui virhe: Error: Tarkista käyttäjänimi ja salasana
    at login (C:\Users\yyy\projects\ts_intro_fs2\index.ts:40:15)
    at <anonymous> (C:\Users\yyy\projects\ts_intro_fs2\index.ts:53:19)
    ... (callstack jatkuu)

sekä:

{ name: 'Testaaja', age: 35 }

*/
