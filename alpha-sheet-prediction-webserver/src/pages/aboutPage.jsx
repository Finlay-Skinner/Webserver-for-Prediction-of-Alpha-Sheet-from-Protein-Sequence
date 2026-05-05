import { NavLink } from "react-router-dom";
import "../styles/aboutPage.css";
import Button from "../components/button";

export default function AboutPage() {
    return (
        <div>
            <main>
                <header className="aboutPageHeader">
                    <h1 className="pageTitle">About</h1>
                </header>

                <div className="aboutPageContent">

                    <div className="imageAndTextSplit">

                        <div className="leftColumn">

                            <section className="aboutBox">
                                <h3 className="sectionTitle">HOW IT WORKS</h3>
                                <div className="aboutText">
                                    <p>Users can enter their protein sequences in the input page, and the server will process the data to predict the presence of alpha-sheet structures. The results will be displayed in a user-friendly format for easy interpretation.</p>
                                    <p>In addition to the prediction results, users will have access to various graphs and visualizations that provide insights into the predicted alpha-sheet structures:</p>
                                </div>
                            </section>

                            <ul className="buttonList aboutText">
                                <li className="buttonListItem">
                                    <h4>Amino Acid Propensities</h4>
                                    Visualises both the aR and aL propensities for each amino acid in the input sequence, allowing users to identify which residues contribute most to alpha-sheet formation.
                                </li>
                                <li className="buttonListItem">
                                    <h4>Graph View</h4>
                                    Displays the propensity values for each window in the protein sequence, allowing users to identify regions with high alpha-sheet propensity.
                                </li>
                            </ul>

                        </div>

                        <div className="rightColumn">
                            <section className="imageContainer">
                                <p>add image here</p>
                            </section>

                            <section className="aboutBox2">
                                <h3 className="sectionTitle">WHY THIS IS IMPORTANT</h3>
                                <div className="aboutText">
                                    <p>The ability to accurately predict the formation of the alpha-sheet structure could potentially improve our understanding of how amyloid diseases are formed, allowing us to spot dangerous toxic intermediates before they lead to disease progression.</p>
                                </div>
                            </section>
                        </div>
                    </div>

                    <NavLink to="/" className="startLink">
                        <Button customButton={"startButton"} text={"Get Started"} />
                    </NavLink>
                </div>
            </main >
        </div >
    );
}