import "../styles/inputPage.css";
import MoleculeIcon from "../assets/molecule.png";
import Button from "../components/button";

export default function InputPage() {
    return (
        <div>
            <main>
                <header className="inputPageHeader">
                    <h1 className="pageTitle"><img src={MoleculeIcon} alt="Molecule Icon" className="titleIcon" /> Input Page <img src={MoleculeIcon} alt="Molecule Icon" className="titleIcon" /></h1>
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
                        />
                        <Button customButton={"predictionButton"} text="Predict" onClick={() => alert("Prediction functionality not implemented yet!")} />
                    </section>

                    {/* The results of the prediction */}
                    <section className="outputBox">
                        <p>Results will be displayed here after prediction.</p>
                    </section>
                </div>
            </main>
        </div>
    );
}