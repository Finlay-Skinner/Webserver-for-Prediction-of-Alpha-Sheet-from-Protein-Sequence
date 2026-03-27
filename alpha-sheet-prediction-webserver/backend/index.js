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

    sequenceUpper = sequence.toUpperCase(); //Convert the input to capital letters
    sequenceArray = sequenceUpper.split(""); //Split the sequence into an array of individual amino acids

    console.log("");
    console.log(alphaR.get(sequenceArray[0]));
    console.log("Received protein sequence for prediction:", sequenceUpper);
    console.log(alphaR.get("T"));

    //example output for now
    res.json({
        result: `Predicted alpha-sheet content for the sequence "${sequence}" is 42%.`
    });
});