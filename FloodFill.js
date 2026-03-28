/*
    [1, 1, 1, 1, 1]
    [1, 0, 1, 0, 1]
    [1, 0, 0, 0, 1]
    [0, 0, 0, 0, 1]
    [1, 1, 1, 1, 1]

    Input: 2d array with same size, and an x and y coordinate of an index
    Output: 2d array with changed connected values using coordinate
    
    Approach:
    - find value at passed in coordinates
    - check every single value around the current value you're on recursively by changing one coordinate value
    - before you leave to the next value, change the current value with the passed in input

*/
function floodFill(matrix, row, col, toReplace) {
    originalValue = matrix[row][col];

    if (originalValue === toReplace) return matrix;


    return fill(matrix, row, col, toReplace, originalValue);
}

function fill(matrix, row, col, toReplace, originalValue) {
    if (matrix[row] === undefined || matrix[row][col] === undefined || matrix[row][col] !== originalValue) return;

    matrix[row][col] = toReplace;

    //left
    fill(matrix, row, col - 1, toReplace, originalValue);
    //right
    fill(matrix, row, col + 1, toReplace, originalValue);
    //top
    fill(matrix, row - 1, col, toReplace, originalValue);
    //bottom
    fill(matrix, row + 1, col, toReplace, originalValue);

    return matrix;
}
