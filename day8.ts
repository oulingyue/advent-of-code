export function part1 (seed: string , start: number, length: number): string {
    let sequence:string[] = seed.split("");
    let i: number = 0;
    while (sequence.length < start + length){
        const chunk:string[] = sequence.slice(i, i + (i+1)).reverse();
        sequence = [...sequence, ...chunk];
        i += 1;
    }
    return sequence.slice(start-1, start + length-1).join('');
}

console.log(part1("kpscdgjf", 1449, 16));