import NavBar from "../components/navBar";
import "../styles/inputPage.css";

export default function InputPage() {
    return (
        <div>
            {/* Adds the navigation bar to the top of the page (from the NavBar component) */}
            <NavBar />

            <main>
                <header className="inputPageHeader">
                    <h1 className="pageTitle">Input Page</h1>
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