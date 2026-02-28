const array = [499, 299, 1500, 799, 1200];
const stepsContainer = document.getElementById("steps");

// Function to display array visually
function displayArray(arr, note = "") {
    if (note) {
        const noteElem = document.createElement("p");
        noteElem.classList.add("note");
        noteElem.innerText = note;
        stepsContainer.appendChild(noteElem);
    }

    const container = document.createElement("div");
    container.classList.add("array-container");

    arr.forEach(num => {
        const elem = document.createElement("div");
        elem.classList.add("element");
        if (num % 2 !== 0) elem.classList.add("odd"); // blue for odd
        elem.innerText = num;
        container.appendChild(elem);
    });

    stepsContainer.appendChild(container);
}

// MergeSort function
function mergeSort(arr) {
    if (arr.length <= 1) return arr;

    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));

    const merged = merge(left, right);
    displayArray(merged, "Merged Step:");
    return merged;
}

// Merge function
function merge(left, right) {
    const result = [];
    let i = 0, j = 0;

    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) result.push(left[i++]);
        else result.push(right[j++]);
    }

    return result.concat(left.slice(i)).concat(right.slice(j));
}

// Function to place even numbers first, then odd
function evenFirst(arr) {
    const sorted = mergeSort(arr);
    const evens = sorted.filter(n => n % 2 === 0);
    const odds = sorted.filter(n => n % 2 !== 0);
    const finalArr = evens.concat(odds);
    displayArray(finalArr, "Final Array (Even First, Odd Later):");
    return finalArr;
}

// Run the visual dry run
evenFirst(array);
