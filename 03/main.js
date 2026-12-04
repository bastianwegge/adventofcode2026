import { readFileSync } from 'node:fs';

const testCases = [
    {
        expectedResult: 1,
        map: [
            "#...#",
            ".....",
            ".....",
            ".....",
            "#...#",
        ].join("\n"),
    },
    {
        expectedResult: 1,
        map: [
            ".#..#",
            ".....",
            ".....",
            ".#..#",
            ".....",
        ].join("\n"),
    },
    {
        expectedResult: 1,
        map: [
            ".....",
            ".....",
            ".##..",
            ".##..",
            ".....",
        ].join("\n"),
    },
    {
        expectedResult: 1,
        map: [
            "#.###",
            ".##.#",
            "##.##",
            ".#.#.",
            ".##.#",
        ].join("\n"),
    },
    {
        expectedResult: 2,
        map: [
            "#..#",
            ".##.",
            ".##.",
            "#..#",
        ].join("\n"),
    },
    {
        expectedResult: 2,
        map: [
            "#...#",
            ".....",
            "..#.#",
            ".....",
            "#.#.#",
        ].join("\n"),
    },
    {
        expectedResult: 2,
        map: [
            "#...#..",
            ".......",
            "..#...#",
            ".......",
            "#...#..",
            ".......",
            "..#...#",
        ].join("\n"),
    },
    {
        expectedResult: 2,
        map: [
            ".##..",
            ".##.#",
            ".....",
            "#.##.",
            "..##.",
        ].join("\n"),
    },
    {
        expectedResult: 5,
        map: [
            "#.#.#",
            ".....",
            "#.#.#",
            ".....",
            "#.#.#",
        ].join("\n"),
    },
    {
        expectedResult: 30,
        map: [
            "#####",
            "#####",
            "#####",
            "#####",
            "#####",
        ].join("\n"),
    },
];

const testCasesPart2 = [
    {
        expectedResult: 1,
        map: [
            "#...#",
            ".....",
            ".....",
            ".....",
            "#...#",
        ].join("\n"),
    },
    {
        expectedResult: 1,
        map: [
            ".#...",
            "....#",
            ".....",
            "#....",
            "...#.",
        ].join("\n"),
    },
    {
        expectedResult: 1,
        map: [
            "..#..",
            ".....",
            "#...#",
            ".....",
            "..#..",
        ].join("\n"),
    },
    {
        expectedResult: 1,
        map: [
            "....#..",
            ".......",
            "#......",
            ".......",
            "......#",
            ".......",
            "..#....",
        ].join("\n"),
    },
    {
        expectedResult: 6,
        map: [
            "#..#..#",
            ".......",
            ".......",
            "#..#..#",
            ".......",
            ".......",
            "#..#..#",
        ].join("\n"),
    },
    {
        expectedResult: 6,
        map: [
            "..#....",
            "....#..",
            ".#....#",
            "...#...",
            "#....#.",
            "..#....",
            "....#..",
        ].join("\n"),
    },
    {
        expectedResult: 5,
        map: [
            "#.###",
            ".##.#",
            "##.##",
            ".#.#.",
            ".##.#",
        ].join("\n"),
    },
    {
        expectedResult: 196,
        map: [
            "#######",
            "#######",
            "#######",
            "#######",
            "#######",
            "#######",
            "#######",
        ].join("\n"),
    },
];

const countSquares = (map, rotated = false) => {
    const rows = map.split('\n');
    const isTree = (row, col) => rows[row]?.[col] === "#";
    // positions of all trees as [row, col]
    const trees = [];
    for (const [row, line] of rows.entries()) {
        for (const [col, cell] of [...line].entries()) {
            if (cell === "#") trees.push([row, col]);
        }
    }
    let squareCount = 0;
    for (const [row1, col1] of trees) {
        for (const [row2, col2] of trees) {
            const dRow = row2 - row1;
            const dCol = col2 - col1;
            if (dCol > 0 && (rotated ? dRow >= 0 : dRow === 0) &&
                isTree(row2 + dCol, col2 - dRow) &&
                isTree(row1 + dCol, col1 - dRow)) {
                squareCount++;
            }
        }
    }
    return squareCount;
};


for (const { map, expectedResult } of testCases) {
    const countOfSquares = countSquares(map);
    if(countOfSquares !== expectedResult) {
        console.log('🚨 case failed,', { countOfSquares, expectedResult })
    } else {
        console.log('✅ case passed,', { countOfSquares, expectedResult })
    }
}

for (const { map, expectedResult } of testCasesPart2) {
    const countOfSquares = countSquares(map, true);
    if(countOfSquares !== expectedResult) {
        console.log('🚨 part 2 case failed,', { countOfSquares, expectedResult })
    } else {
        console.log('✅ part 2 case passed,', { countOfSquares, expectedResult })
    }
}

const input = readFileSync('input.txt', 'utf8').trim();
console.log('task1:', countSquares(input));
console.log('task2:', countSquares(input, true));