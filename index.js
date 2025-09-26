const quotes = [
    "Earing biscuit is good for your health",
    "When eating biscuits, make sure yiu chew properly",
    "Type out any think you can think of, and make it a quote",
    "Always make a qutoe out of thin air",
    "that is how philosophers do it",
    "Allow your quotes to be replicated everywhere",
    "But make sure it is always attributed to you",
    "Being judiciously used is the aim of every quote",
    "At the end, evrything i wrote here is gibberish"
]

const usedIndexes = new Set()   // Set is used to determine whether something exist in an array or not.
const quoteElement = document.getElementById("quote")

// Randomly pick quote and use set to make sure we don't repeat any quote until we have exhausted all the quotes

function generateQuote() {
    if (usedIndexes.size >= quotes.length) {     // for set you use "size", for array you use length
        usedIndexes.clear()

    }     
    while (true) {      // To make sure you are not stuck in an infinite while loop, apply the above if statement
        const randomIdx = Math.floor(Math.random() * quotes.length)     // .floor( enaables rounding down as the number of quotes reduces), .random( enables random selection of quotes), .length( the total number of quote indexes)

        if (usedIndexes.has(randomIdx)) continue

        const quote = quotes[randomIdx]
        quoteElement.innerHTML = quote;
        usedIndexes.add(randomIdx)
        break
    }
    // quoteElement.innerHTML = "Hello world"  // Set what is between the opening and closing tags of a paragragh to a quote
}