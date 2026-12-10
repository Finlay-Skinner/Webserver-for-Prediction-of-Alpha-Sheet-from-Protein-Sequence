import { NavLink } from "react-router-dom";
import "../styles/aboutPage.css";
import Button from "../components/button";
import alphaSheetImage from "../assets/alpha_sheet.png";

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
                                    <p>In addition to the prediction results, users will have access to a line graph format and visualizations that provide insights into the predicted output results.</p>
                                </div>
                            </section>

                            <section className="aboutBox">
                                <h3 className="sectionTitle">GRAPH VIEW</h3>
                                <div className="aboutText">
                                    <p>Creates a line graph to display the calculated propensities for each slding window in the protein sequence. Obviously displays the threshold cutoff point for the current prediction with a line on the graph. Any propensities shown to be above this line have a high-propensity to misfold into an alpha-sheet, potentially meaning the formation of an amyloid disease may be possible in that protein sequence.</p>
                                </div>
                            </section>

                        </div>

                        <div className="rightColumn">
                            <section className="imageContainer">
                                <img src={alphaSheetImage} alt="Alpha Sheet" className="image"></img>
                                <p className="imageDescription"> (A) α-sheet model of Pauling and Corey (Pauling and Corey, 1951) (B) α-sheet model determined by Hayward and Milner-White (Hayward and Milner-White, 2011)</p>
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