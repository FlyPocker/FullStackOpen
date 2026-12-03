/*const parseArguments = (args: string[]): { height: number, weight: number } => {
    if (args.length < 4) throw new Error('Not enough arguments');
    if (args.length > 4) throw new Error('Too many arguments');

    const height = Number(args[2]);
    const weight = Number(args[3]);

    if (isNaN(height) || isNaN(weight)) {
        throw new Error('Provided values are not numbers');
    }

    return {    height, weight };
};*/

const calculateBmi = (height: number, weight: number): string => {
    const bmi = weight / (height * height / 10000);
    if (bmi < 18.5) {
        return 'Underweight';
    }
    if (bmi >= 18.5 && bmi < 24.9) {
        return 'Normal weight';
    }
    if (bmi >= 25 && bmi < 29.9) {
        return 'Overweight';
    }
    return 'Obese';
}

export { calculateBmi };