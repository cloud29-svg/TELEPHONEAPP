class Telephone {
    constructor() {
        this.phoneNumbers =[];
        this.observers = [];
    }


addPhoneNumber(number) {
    this.phoneNumbers.push(number);

}
    


removePhoneNumber(number) {

    const index =
    this.phoneNumbers.indexOf(number);

    if (index !== -1) {
        this.phoneNumbers.splice(index, 1);
    }
} 

dialPhoneNumber(number) {
    
    if
     (this.phoneNumbers.includes(number)) {
        this._notifyObservers(number);
    } else {
        console.log(`cannot dail ${number} - number not in contact list`);

    }
}
addObserver(observer) {
    this.observers.push(observer);
}

removeObserver(observer) {
    const index = 
    this.observers.indexOf(observer);
    if (index !== -1) {
        this.observers.splice(index, 1);
    }
}

_notifyObservers(number) {
    for (let observer of this.observers) {
        observer.update(number);
    }
}

}

// print only the phoneNumbers

class PhoneNumberOnlyObserver {
    update(phoneNumber) {
        console.log(phoneNumber);
    }
}

class DaillingMessageObserver {
    update(phoneNumber) {
        console.log(`Now Dailling ${phoneNumber}`);
    }
}

const myPhone = new Telephone();
const observerA = new
PhoneNumberOnlyObserver();
const observerB = new
DaillingMessageObserver();

myPhone.addObserver(observerA);
myPhone.addObserver(observerB);

myPhone.addPhoneNumber("07023233214");
myPhone.addPhoneNumber("08012345678");

console.log("--- Dailing existing number ---");

myPhone.dialPhoneNumber("07023233214");

console.log("\n--- Dailing non-existing number ----");
myPhone.dialPhoneNumber("999999999");

console.log("\n--- Removing 08012345678 then dailing ---");
myPhone.removePhoneNumber("08012345678");
myPhone.dialPhoneNumber("08012345678");
