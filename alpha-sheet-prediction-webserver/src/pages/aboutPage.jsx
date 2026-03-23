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
                                    <p>Users can input their protein sequences in the input page, and the server will process the data to predict the presence of alpha-sheet structures. The results will be displayed in a user-friendly format for easy interpretation.</p>
                                    <p>In addition to the prediction results, users will have access to various graphs and visualizations that provide insights into the predicted alpha-sheet structures:</p>
                                </div>
                            </section>

                            <ul className="buttonList aboutText">
                                <li className="buttonListItem">
                                    <h4>Amino Acid Propensity</h4>
                                    Visualizes the preference of each amino acid for forming alpha-sheets.
                                </li>
                                <li className="buttonListItem">
                                    <h4>CDF</h4>
                                    Shows how many sequence segments have a given propensity score or lower, letting you see how common high α-sheet–like scores are.
                                </li>
                                <li className="buttonListItem">
                                    <h4>Ramachandran Plot</h4>
                                    Displays a plot of the phi and psi angles of the given amino acids, indicating which proteins are likely to misfold.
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
                                    <p>Alpha-sheet structures play a crucial role in the folding and function of proteins. Accurate prediction of these structures can provide insights into protein behavior and aid in drug discovery and other applications in biotechnology.</p>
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