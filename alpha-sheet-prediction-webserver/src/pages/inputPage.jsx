import { useState } from "react";
import "../styles/inputPage.css";
import MoleculeIcon from "../assets/molecule.png";
import DownloadIcon from "../assets/direct-download.png";
import Button from "../components/button";

export default function InputPage() {
    const [proteinSequence, setProteinSequence] = useState("");
    const [predictionResult, setPredictionResult] = useState("");

    const handlePrediction = async () => {
        // Simulate an API call to the backend
        const response = await fetch("http://localhost:3001/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ sequence: proteinSequence })
        });

        const data = await response.json();
        setPredictionResult(data.result);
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
                        <Button customButton={"predictionButton"} text="Predict" onClick={handlePrediction} />
                    </section>

                    {/* The results of the prediction */}
                    <section className="outputBox">
                        <div className="outputArea">
                            <p className="outputText">{predictionResult || "Prediction results will be displayed here after you click the Predict button."}</p>
                        </div>

                        <div className="outputInteraction">
                            <img src={DownloadIcon} alt="Download Icon" className="downloadIcon" onClick={() => alert("Download functionality not implemented yet!")} />
                            <Button customButton={"displayGraph"} text="Amino Acid Propensity" onClick={() => alert("Graph functionality not implemented yet!")} />
                            <Button customButton={"displayGraph"} text="CDF" onClick={() => alert("Graph functionality not implemented yet!")} />
                            <Button customButton={"displayGraph"} text="Ramachandran Plot" onClick={() => alert("Graph functionality not implemented yet!")} />
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}