import { useState } from "react";
import "../styles/inputPage.css";
import MoleculeIcon from "../assets/molecule.png";
import DownloadIcon from "../assets/direct-download.png";
import Button from "../components/button";
import ValidationMessage from "../components/validationMessage";

import Chart from "chart.js/auto";
import LineGraph from "../components/propensitiesGraph";
import { CategoryScale } from "chart.js";

Chart.register(CategoryScale);

export default function InputPage() {
    const [proteinSequence, setProteinSequence] = useState("");
    const [windowLength, setWindowLength] = useState(7);
    const [threshold, setThreshold] = useState(2);

    const [predictionResult, setPredictionResult] = useState("");
    const [finalPropensitiesArray, setFinalPropensitiesArray] = useState([]);
    const [graphLine, setGraphLine] = useState([]);

    const [currentWindow, setCurrentWindow] = useState([0]);
    const [windowPropensity, setWindowPropensity] = useState(0);

    const [showGraphView, setShowGraphView] = useState(false);
    const [validationMessage, setValidationMessage] = useState(false);
    const [validationText, setValidationText] = useState("");
    const [validationType, setValidationType] = useState("error");

    const showMessage = (type, text) => {
        setValidationType(type);
        setValidationText(text);
        setValidationMessage(true);
    };

    const handlePrediction = async () => {
        //Basic validation for the input sequence
        if (proteinSequence === "") {
            showMessage("warning", "Please enter a protein sequence before clicking Predict.");
            return;
        }

        if (!/^[ACDEFGHIKLMNPQRSTVWYacdefghiklmnpqrstvwy]+$/.test(proteinSequence)) {
            showMessage("warning", "Please enter a valid protein sequence containing only the 20 standard amino acids (ACDEFGHIKLMNPQRSTVWY).");
            return;
        }

        if (proteinSequence.length < windowLength) { //CHANGE THIS VALUE WHEN THE DIFFERENT WINDOW LENGTHS IS IMPLEMENTED
            showMessage("warning", `Please enter a protein sequence that is at least ${windowLength} amino acids long.`);
            return;
        }

        const { finalThreshold } = await determineThreshold();
        console.log(finalThreshold, "from the API call");
        setGraphLine(finalThreshold);

        const response = await fetch("http://localhost:3001/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                sequence: proteinSequence,
                windowLength: windowLength,
                threshold: finalThreshold
            })
        });

        //Log error message if something goes wrong with the prediction request
        if (!response.ok) {
            const errorData = await response.json();
            console.error("Error in prediction:", errorData.error);
            return;
        }

        const data = await response.json();
        setPredictionResult(data);
        setFinalPropensitiesArray(data.finalPropensities);

        setCurrentWindow(data.startingWindow);
        setWindowPropensity(data.startingPropensity);

        showMessage("success", "Prediction complete!");
    };

    const shiftWindow = async (direction, currentWindow) => {
        const { finalThreshold } = await determineThreshold();

        const response = await fetch("http://localhost:3001/shiftWindow", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                direction: direction,
                currentWindow: currentWindow,
                sequence: proteinSequence,
                windowLength: windowLength,
                threshold: finalThreshold
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error("Error in shifting window:", errorData.error);
            return;
        }

        const data = await response.json();
        setCurrentWindow(data.newWindow);
        setWindowPropensity(data.newPropensity);
    };

    //Determines the threshold value based on the current window length selected
    const determineThreshold = () => {
        let finalThreshold;

        switch (threshold) {
            case 2:
                switch (windowLength) {
                    case 5:
                        finalThreshold = 1.1;
                        break;
                    case 7:
                        finalThreshold = 1.1;
                        break;
                    case 9:
                        finalThreshold = 1.2;
                        break;
                    default:
                        console.error("Error in threshold selection.");
                };
                break;
            case 5:
                switch (windowLength) {
                    case 5:
                        finalThreshold = 0.84;
                        break;
                    case 7:
                        finalThreshold = 0.8;
                        break;
                    case 9:
                        finalThreshold = 0.78;
                        break;
                    default:
                        console.error("Error in threshold selection.");
                };
                break;
            case 10:
                switch (windowLength) {
                    case 5:
                        finalThreshold = 0.59;
                        break;
                    case 7:
                        finalThreshold = 0.56;
                        break;
                    case 9:
                        finalThreshold = 0.47;
                        break;
                    default:
                        console.error("Error in threshold selection.");
                };
                break;
            default:
                console.error("Error in threshold selection.");
        };

        return { finalThreshold };
    };

    //Changes the output view to line graph view
    const setGraphView = () => {
        setShowGraphView((prev) => !prev);
    };

    return (
        <div>
            <main>
                <header className="inputPageHeader">
                    <h1 className="pageTitle"><img src={MoleculeIcon} alt="Molecule Icon" className="titleIcon" /> Alpha-Sheet Prediction <img src={MoleculeIcon} alt="Molecule Icon" className="titleIcon" /></h1>
                    <p>This is where you can input your protein sequence for alpha-sheet prediction.</p>
                </header>

                <div className="inputPageContent">
                    {/* The input form */}
                    <section className="inputForm">
                        <textarea
                            className="textBox"
                            name="proteinSequence"
                            type="text"
                            placeholder="Enter a protein sequence"
                            value={proteinSequence}
                            onChange={(e) => setProteinSequence(e.target.value)}
                        />
                        <section className="inputOptions">
                            <div className="titleAndSelector">
                                <p>Window Length:</p>
                                <select className="selectors" name="windowLength" defaultValue={"7"} onChange={(e) => setWindowLength(parseInt(e.target.value))}>
                                    <option value="5">5</option>
                                    <option value="7">7</option>
                                    <option value="9">9</option>
                                </select>
                            </div>

                            <div className="titleAndSelector">
                                <p>Threshold:</p>
                                <select className="selectors" name="threshold" defaultValue={"2"} onChange={(e) => setThreshold(parseInt(e.target.value))}>
                                    <option value="2">2%</option>
                                    <option value="5">5%</option>
                                    <option value="10">10%</option>
                                </select>
                            </div>
                        </section>
                        <Button customButton={"predictionButton"} text="Predict" onClick={handlePrediction} />
                    </section>

                    {/* The results of the prediction */}
                    <section className="outputBox">
                        <div className="outputArea">
                            {!showGraphView &&
                                <h2 className="outputTextTitle">Prediction Results</h2>}

                            {/* Displays the string-based output */}
                            {!showGraphView &&
                                <div className="outputTextBox">
                                    <div className="outputTextArea">
                                        {/* Display the sequence while highlighting the high proensity areas and the currently selected window */}
                                        <p className="outputText">{predictionResult ? predictionResult.sequence.map((aa, index) => (
                                            <span
                                                key={index}
                                                className={[predictionResult.highlightedAreas.includes(index) ? "highPropensity" : "", currentWindow.includes(index) ? "currentWindow" : ""].join(" ")}
                                            >
                                                {aa}
                                            </span>
                                        )) : "Prediction results will be displayed here after you click the Predict button."}</p>
                                    </div>
                                    <div className="windowControl">
                                        <p className={"outputTextTitle windowBox"}>Window {currentWindow[0] + 1}</p>
                                        <div className="windowControlButton">
                                            <Button customButton={"shiftButton"} text="<" onClick={() => shiftWindow("left", currentWindow)} />
                                            <Button customButton={"shiftButton"} text=">" onClick={() => shiftWindow("right", currentWindow)} />
                                        </div>
                                    </div>
                                </div>}

                            {!showGraphView &&
                                <div className="outputPropBox">
                                    <div className="outputPropArea">
                                        <p className="propTextTitle">Window Propensity:</p>
                                        <p className="outputText">{windowPropensity === 0 ? "N/A" : `${windowPropensity} | Threshold: ${graphLine}`}</p>
                                    </div>
                                </div>}

                            {/* Displays the line graph version of the output */}
                            {showGraphView &&
                                <div className="chartContainer">
                                    <LineGraph chartData={finalPropensitiesArray} threshold={graphLine} />
                                </div>}
                        </div>

                        <div className="outputInteraction">
                            <img src={DownloadIcon} alt="Download Icon" className="downloadIcon" onClick={() => alert("Download functionality not implemented yet!")} />
                            <Button customButton={"displayGraph"} text="Amino Acid Propensities" onClick={() => alert("Graph functionality not implemented yet!")} />
                            <Button customButton={"displayGraph"} text="Graph View" onClick={() => setGraphView()} />
                        </div>
                    </section>
                </div>

                <ValidationMessage
                    visible={validationMessage}
                    type={validationType}
                    message={validationText}
                    onHide={() => setValidationMessage(false)}
                />
            </main>
        </div>
    );
}