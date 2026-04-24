const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());

app.use(express.json());

// Checks the Backend is running
app.get("/", (req, res) => {
    res.send("Backend is running");
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log("Press CTRL+C to stop the server");
});

//Map for predefined propensity values for each amino acid for the aR region
const alphaR = new Map([
    ['A', 0.1603],
    ['C', -0.1216],
    ['G', -0.3544],
    ['E', 0.1481],
    ['D', -0.0575],
    ['V', -0.0630],
    ['P', -0.1070],
    ['H', -0.0899],
    ['L', 0.0920],
    ['W', 0.0158],
    ['Q', 0.0963],
    ['I', 0.0088],
    ['Y', -0.0534],
    ['R', 0.0808],
    ['T', -0.1416],
    ['S', -0.0853],
    ['M', 0.0850],
    ['N', -0.1762],
    ['K', 0.0797],
    ['F', -0.0481]
]);

//Map for predefined propensity values for each amino acid for the aL region
const alphaL = new Map([
    ['A', -0.2304],
    ['C', 0.0565],
    ['G', -0.1684],
    ['E', -0.0126],
    ['D', 0.4245],
    ['V', -1.0921],
    ['P', -2.3533],
    ['H', 0.2928],
    ['L', -0.5954],
    ['W', -0.3565],
    ['Q', 0.2195],
    ['I', -1.2562],
    ['Y', -0.2008],
    ['R', 0.0606],
    ['T', -0.8369],
    ['S', -0.0699],
    ['M', -0.2335],
    ['N', 0.7669],
    ['K', 0.1929],
    ['F', -0.2312]
]);

app.post("/predict", (req, res) => {
    const { sequence } = req.body;

    const sequenceUpper = sequence.toUpperCase(); //Convert the input to capital letters
    const sequenceArray = sequenceUpper.split(""); //Split the sequence into an array of individual amino acids

    const windowLength = 7; //HAVE AN OPTION TO CHANGE THIS VALUE FOR DIFFERENT WINDOW LENGTHS
    const CDFCutoff = 1.1; //(2% cutoff) HAVE AN OPTION TO CHANGE THIS VALUE FOR DIFFERENT CDF CUT-OFFS

    //Console log all the data for testing purposes
    // console.log("");
    // console.log(`Received sequence: ${sequenceUpper}`);
    // for (let i = 0; i < sequenceArray.length; i++) {
    //     console.log(`Residue ${i}: Amino Acid ${sequenceArray[i]}, aR Propensity: ${alphaR.get(sequenceArray[i])}, aL Propensity: ${alphaL.get(sequenceArray[i])}`);
    //     console.log("");
    // };

    //Sliding window array generation - Stores each window to be processed for prediction
    const slidingWindows = [[]];

    //Populates the sliding window array with a number of amino acids in the given sequence equal to the window length
    for (let i = 0; i < sequenceArray.length; i++) {
        if (i < windowLength) {
            slidingWindows[0].push(sequenceArray[i]);
        } else {
            slidingWindows.push(sequenceArray.slice(i - windowLength + 1, i + 1));
        }
    };

    //Console log the sliding windows for testing purposes
    console.log("Generated sliding windows:");
    for (let i = 0; i < slidingWindows.length; i++) {
        console.log(`Window ${i}: ${slidingWindows[i].join("")}`);
    };

    const slidingWindowPropensitiesaR = [];
    const slidingWindowPropensitiesaL = [];

    //aR first calculation
    for (let i = 0; i < slidingWindows.length; i++) {
        propensity = 0;
        //Looks through all amino acid windows and adds either the aR or aL propensity values for each amino acid to the total depending on its location in the window
        for (let j = 0; j < slidingWindows[i].length; j++) {
            if (j % 2 == 0) { //Even positions in the window are aR, odd positions are aL
                propensity += alphaR.get(slidingWindows[i][j]);
            } else {
                propensity += alphaL.get(slidingWindows[i][j]);
            }
        }
        slidingWindowPropensitiesaR[i] = propensity;
    };

    //aL first calculation
    for (let i = 0; i < slidingWindows.length; i++) {
        propensity = 0;
        for (let j = 0; j < slidingWindows[i].length; j++) {
            if (j % 2 == 0) { //Even positions in the window are aL, odd positions are aR
                propensity += alphaL.get(slidingWindows[i][j]);
            } else {
                propensity += alphaR.get(slidingWindows[i][j]);
            }
        }
        slidingWindowPropensitiesaL[i] = propensity;
    };

    //Compare the aR first propensities and the aL first propensities, taking the largest output of the two for each window
    const finalPropensities = [];

    for (let i = 0; i < slidingWindows.length; i++) {
        if (slidingWindowPropensitiesaR[i] > slidingWindowPropensitiesaL[i]) {
            finalPropensities[i] = slidingWindowPropensitiesaR[i];
        } else {
            finalPropensities[i] = slidingWindowPropensitiesaL[i];
        }
    };

    const highPropensityWindows = [];

    //Compare the final propensities to the CDF cutoff to determine if the window is predicted to misfold into an alpha-sheet
    for (let i = 0; i < finalPropensities.length; i++) {
        if (finalPropensities[i] >= CDFCutoff) {
            highPropensityWindows.push(slidingWindows[i]);
        }
    };

    console.log(sequenceArray);
    console.log("High Propensity Windows:", highPropensityWindows);

    const startingAminoAcids = new Set();

    //Gets the first amino acid of each high propensity window
    for (let i = 0; i < highPropensityWindows.length; i++) {
        startingAminoAcids.add(highPropensityWindows[i][0]);
    };

    console.log(startingAminoAcids);

    const highlightedSequence = [];

    //Finds the window in the sequence and highlights it in the frontend
    for (let i = 0; i < sequenceArray.length; i++) {
        if (startingAminoAcids.has(sequenceArray[i])) {
            console.log(`Found a starting amino acid for a high propensity window at position ${i}: ${sequenceArray[i]}`);
            for (let j = 0; j < highPropensityWindows.length; j++) {
                const tempWindow = ([]);
                for (let k = 0; k < windowLength; k++) {
                    tempWindow.push(sequenceArray[i + k]);
                };
                if (tempWindow.join("") === highPropensityWindows[j].join("")) {
                    console.log(`Found a corresponding window ${tempWindow.join("")} at position ${i} that matches the high propensity window ${highPropensityWindows[j].join("")}`);
                    for (let k = 0; k < windowLength; k++) {
                        highlightedSequence.push(i + k);
                    }
                }
            }
        }
    };

    //Example output for now
    res.json({
        sequence: sequenceArray,
        highlightedAreas: highlightedSequence
    });
});