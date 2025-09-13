type Vehicle = {
    plate_no: string;
    owner_name: string;
    speed: number;
    printSpeed(): void;
};

type Person = {
    full_name: string;
    birthday: Date;
    speed: number;
    printSpeed(): void;
};

const myCar: Vehicle = {
    plate_no: "ABC 1234",
    owner_name: "John Doe",
    speed: 50,
    printSpeed: function () {
        console.log(`Current speed of ${this.plate_no} is ${this.speed} km/h`);
    },
};

const janeDee: Person = {
    full_name: "Jane Dee",
    birthday: new Date("1990-05-15"),
    speed: 6.5,
    printSpeed: function () {
        console.log(
            `Current speed is of ${this.full_name} is ${this.speed} km/h`
        );
    },
};

function speedTest(contestant: Person | Vehicle): void {
    contestant.printSpeed();
}

speedTest(myCar);
speedTest(janeDee);

enum DistanceUnit {
    KILOMETER = "km",
    MILE = "m",
}

type Contestant = Person | Vehicle;
