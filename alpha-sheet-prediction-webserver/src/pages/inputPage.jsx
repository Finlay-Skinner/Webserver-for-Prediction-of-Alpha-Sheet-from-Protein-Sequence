import { useState } from "react";
import "../styles/inputPage.css";
import MoleculeIcon from "../assets/molecule.png";
import DownloadIcon from "../assets/direct-download.png";
import Button from "../components/button";

export default function InputPage() {
    const [proteinSequence, setProteinSequence] = useState("");
    const [predictionResult, setPredictionResult] = useState("");

    const handlePrediction = async () => {
        const response = await fetch("http://localhost:3001/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ sequence: proteinSequence })
        });

        //Log error message if something goes wrong with the prediction request
        if (!response.ok) {
            const errorData = await response.json();
            console.error("Error in prediction:", errorData.error);
            return;
        }

        //Basic validation for the input sequence
        if (proteinSequence === "") {
            alert("Please enter a protein sequence before clicking Predict.");
            return;
        }

        //CHANGE THIS SO IT STOPS THE CALCULATION BEFORE IT HAPPENS IN THE BACKEND RATHER THAN JUST ALERTING THE USER AFTERWARDS
        if (proteinSequence.length < 7) { //CHANGE THIS VALUE WHEN THE DIFFERENT WINDOW LENGTHS IS IMPLEMENTED
            alert("Please enter a protein sequence that is at least 5 amino acids long.");
            return;
        }

        if (!/^[ACDEFGHIKLMNPQRSTVWYacdefghiklmnpqrstvwy]+$/.test(proteinSequence)) {
            alert("Please enter a valid protein sequence containing only the 20 standard amino acids (ACDEFGHIKLMNPQRSTVWY).");
            return;
        }

        const data = await response.json();
        setPredictionResult(data);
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
                                <select className="selectors" defaultValue={"7"}>
                                    <option value="5">5</option>
                                    <option value="7">7</option>
                                    <option value="9">9</option>
                                </select>
                            </div>

                            <div className="titleAndSelector">
                                <p>Threshold:</p>
                                <select className="selectors" defaultValue={"1.1"}>
                                    <option value="1.1">2%</option>
                                </select>
                            </div>
                        </section>
                        <Button customButton={"predictionButton"} text="Predict" onClick={handlePrediction} />
                    </section>

                    {/* The results of the prediction */}
                    <section className="outputBox">
                        <div className="outputArea">
                            <h2 className="outputTextTitle">Prediction Results</h2>
                            <div className="outputTextBox">
                                <div className="outputTextArea">
                                    {/* Display the sequence while highlighting the high proensity areas */}
                                    <p className="outputText">{predictionResult ? predictionResult.sequence.map((aa, index) => (
                                        <span
                                            key={index}
                                            className={predictionResult.highlightedAreas.includes(index) ? "highPropensity" : ""}
                                        >
                                            {aa}
                                        </span>
                                    )) : "Prediction results will be displayed here after you click the Predict button."}</p>
                                </div>
                                <div className="windowControl">
                                    <p className={"outputTextTitle windowBox"}>Window X</p>
                                    <div className="windowControlButton">
                                        <Button customButton={"shiftButton"} text="<" onClick={() => alert("Moves the box left a window")} />
                                        <Button customButton={"shiftButton"} text=">" onClick={() => alert("Moves the box right a window")} />
                                    </div>
                                </div>
                            </div>
                            <div className="outputPropBox">
                                <div className="outputPropArea">
                                    <p className="propTextTitle">Window Propensity:</p>
                                    <p className="outputText">E.g. 0.75</p>
                                </div>
                            </div>
                        </div>

                        <div className="outputInteraction">
                            <img src={DownloadIcon} alt="Download Icon" className="downloadIcon" onClick={() => alert("Download functionality not implemented yet!")} />
                            <Button customButton={"displayGraph"} text="Amino Acid Propensity" onClick={() => alert("Graph functionality not implemented yet!")} />
                            <Button customButton={"displayGraph"} text="CDF" onClick={() => alert("Graph functionality not implemented yet!")} />
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}