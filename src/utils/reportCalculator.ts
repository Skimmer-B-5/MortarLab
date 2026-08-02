export function average(values: number[]) {

    if (!values.length) return 0;

    return (
        values.reduce((a, b) => a + b, 0) /
        values.length
    );
}

export function maximum(values: number[]) {

    if (!values.length) return 0;

    return Math.max(...values);
}

export function minimum(values: number[]) {

    if (!values.length) return 0;

    return Math.min(...values);
}

export function standardDeviation(values: number[]) {

    if (values.length <= 1)
        return 0;

    const avg = average(values);

    const variance =
        values.reduce(
            (sum, x) =>
                sum +
                Math.pow(x - avg, 2),
            0
        ) /
        (values.length - 1);

    return Math.sqrt(variance);
}

export function coefficientOfVariation(
    values: number[]
) {

    const avg = average(values);

    if (avg === 0)
        return 0;

    return (
        standardDeviation(values) /
        avg
    ) * 100;
}