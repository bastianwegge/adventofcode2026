import { readFileSync } from 'node:fs';

const input = readFileSync('input.txt', 'utf8').trim();
const waypoints = "roygbv".repeat(input.length);

function rearrange(program: string): string {
    const colors = "roygbv";
    let remaining = program;
    let rearranged = "";
    let position = 0;
    while (remaining !== "") {
        for (let d = 6; d >= 1; d--) {
            const color = colors[(position + d) % 6];
            if (remaining.includes(color)) {
                remaining = remaining.replace(color, "");
                rearranged += color;
                position = (position + d) % 6;
                break;
            }
        }
    }
    return rearranged;
}

function travel(program: string): number {
    let distance = 0;
    let hitmap = program;
    for(let waypoint of waypoints.slice(1)) {
        distance += 1;
        if (waypoint === hitmap[0]) { hitmap = hitmap.slice(1); }
        if (hitmap === "") { break; }
    }
    return distance;
}

console.log('task1:', travel(input));
console.log('task2:', travel(rearrange(input)));
