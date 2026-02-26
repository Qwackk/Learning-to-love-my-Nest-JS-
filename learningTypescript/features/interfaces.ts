interface Vehicle {
    name: string;
    year: number;
    broken: boolean;
}


const oldCivic = {
    name: 'civic',
    year: 2000,
    broken: true
};

const printVehicle = (vechicle: Vehicle): void => {
    console.log(`Name: ${vechicle.name}`);
    console.log(`Year: ${vechicle.year}`);
    console.log(`Broken: ${vechicle.broken}`);
};

printVehicle(oldCivic);