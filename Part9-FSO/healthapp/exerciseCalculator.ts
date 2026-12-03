
const parseExerciseArguments = (args: string[]): number[] => {
    if (args.length < 3) throw new Error('Not enough arguments');
    const days = args.slice(2).map(arg => {
        const day = Number(arg);
        if (isNaN(day)) {
            throw new Error('Provided values are not numbers');
        }
        return day;
    });
    return days;
};

interface ExerciseResult {
    periodLength: number;
    trainingDays: number;
    success: boolean;
    rating: number;
    ratingDescription: string;
    target: number;
    average: number;
}

const calculateExercises = (days: number[], target: number): ExerciseResult => {
    const periodLength = days.length;
    const trainingDays = days.filter(day => day > 0).length;
    const average = days.reduce((sum, day) => sum + day, 0) / periodLength;
    const success = average >= target;
    const rating = success ? 3 : (average >= target / 2 ? 2 : 1);
    const ratingDescription = success ? 'Great job!' : (average >= target / 2 ? 'Not too bad but could be better' : 'You need to work harder');
    return {
        periodLength,
        trainingDays,
        success,
        rating,
        ratingDescription,
        target,
        average
    };
}

export { parseExerciseArguments, calculateExercises, ExerciseResult };