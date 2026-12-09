export const colors = 'roygbv'.split('');
export function makeLegend(colors: string[]): Map<string, number> {
    const legend = new Map();
    colors.forEach(value => legend.set(value, colors.indexOf(value)))
    return legend;
}

export function part1(program :string): number {
    const legend = makeLegend(colors);
    const directions = program.split('');
    let steps = 0;
    let curr = colors[0];
    for (let i = 0; i < directions.length ; i ++) {
        steps += (((legend.get(directions[i]) ?? 0) - (legend.get(curr) ?? 0) + colors.length) % colors.length) || colors.length;
        curr = directions[i];
    }
    return steps
}

// console.log(part1('rvbgrogovrbrgobrgbgrbvvgrovrogrggrrgbvrboborbgggbggrrgroggggobbrvorrborgrrvbgorrgbvggbbggrvvgroorgbbbvbgrrvbgvgrorgggvoggrrobgggbvggrggbvrbgorgrorgrgrrbbrborggrgbogbrgorvogrvobbgbggggbrbrrvbgggggrbovgvgobooovorvgovgrgrroovgrbgvgoovbgvgrrrorboogobgrvrvborrgrbgbvbovvbobvbggbggorbbrrbgbvbbrgooggrvgoobvgbvvgvvrvroobgbgrggvvorbrrogbrorogbgboggbgggrvgggovvbgbvoggvogrrorvbgggrrobrbvbvgrbgggvrrorrgggrrgobgrvrogvrrggrrgrgrbrbvrbbobooogbvbgggvbbggggrroovrbbvgbrgborgrggbrrvggvgbbrbgogbogvgovgrbbrvggogoggrrbgbggbgvvgoorbggbgvgogrbbrgbbbrgobvvbbbbbgrgbgoorobvogvbrrbbrbbrggbrovrvborrbrbroogrrgrgggvggvbgbvovgbbbrbgbrogggbvvrggvrvggbggvbggrbrggbroorbrbgrbrvbgvvggrobgvbrbvggrvgrbbbbgogbgrvoggobrrrgggvvrbbbrbbggrbrboobbbgogbbvrvvbbbrggvgbbbbggbggvvvgroggbvoggbgobrvbrvbgvgrrrgbgobrbgoggrrogvobggogggbrrbrogvoggbrgrvbgororgorrbbogggobggogobgbbggbvgrbgrrrgvbgborbggvrbvbrvrggbgrgobbrbborgbgggggrvbbrbrbggbbgrbobvgrrgrrbbgogvgrbbbobgbvrgvboobrorgvobgbboooggggrgrgr'));


export function part2(program :string): number {
    const legend = makeLegend(colors);
    legend.set('r', 7);
    const directions = program.split('').sort((a,b)=> (legend.get(b)|| 0) - (legend.get(a) || 0))
    legend.set('r', 0);
    let steps = 0;
    let curr = colors[0];
    for (let i = 0; i < directions.length ; i ++) {
        steps += (((legend.get(directions[i]) ?? 0) - (legend.get(curr) ?? 0) + colors.length) % colors.length) || colors.length;
        curr = directions[i];
    }
    return steps;
}

console.log('part2 :' + part2('rvbgrogovrbrgobrgbgrbvvgrovrogrggrrgbvrboborbgggbggrrgroggggobbrvorrborgrrvbgorrgbvggbbggrvvgroorgbbbvbgrrvbgvgrorgggvoggrrobgggbvggrggbvrbgorgrorgrgrrbbrborggrgbogbrgorvogrvobbgbggggbrbrrvbgggggrbovgvgobooovorvgovgrgrroovgrbgvgoovbgvgrrrorboogobgrvrvborrgrbgbvbovvbobvbggbggorbbrrbgbvbbrgooggrvgoobvgbvvgvvrvroobgbgrggvvorbrrogbrorogbgboggbgggrvgggovvbgbvoggvogrrorvbgggrrobrbvbvgrbgggvrrorrgggrrgobgrvrogvrrggrrgrgrbrbvrbbobooogbvbgggvbbggggrroovrbbvgbrgborgrggbrrvggvgbbrbgogbogvgovgrbbrvggogoggrrbgbggbgvvgoorbggbgvgogrbbrgbbbrgobvvbbbbbgrgbgoorobvogvbrrbbrbbrggbrovrvborrbrbroogrrgrgggvggvbgbvovgbbbrbgbrogggbvvrggvrvggbggvbggrbrggbroorbrbgrbrvbgvvggrobgvbrbvggrvgrbbbbgogbgrvoggobrrrgggvvrbbbrbbggrbrboobbbgogbbvrvvbbbrggvgbbbbggbggvvvgroggbvoggbgobrvbrvbgvgrrrgbgobrbgoggrrogvobggogggbrrbrogvoggbrgrvbgororgorrbbogggobggogobgbbggbvgrbgrrrgvbgborbggvrbvbrvrggbgrgobbrbborgbgggggrvbbrbrbggbbgrbobvgrrgrrbbgogvgrbbbobgbvrgvboobrorgvobgbboooggggrgrgr'));