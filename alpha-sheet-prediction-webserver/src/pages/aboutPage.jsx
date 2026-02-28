import { NavLink } from "react-router-dom";
import "../styles/aboutPage.css";
import Button from "../components/button";

export default function AboutPage() {
    return (
        <div>
            <main>
                <header className="aboutPageHeader">
                    <h1 className="pageTitle">Alpha Sheet Prediction</h1>
                </header>

                <div className="aboutPageContent">

                    <div className="imageAndTextSplit">
                        <section className="aboutText">
                            <h3>HOW IT WORKS</h3>
                            <p>Users can input their protein sequences in the input page, and the server will process the data to predict the presence of alpha-sheet structures. The results will be displayed in a user-friendly format for easy interpretation.</p>
                        </section>

                        <section className="imageContainer">
                            <p>add image here</p>
                        </section>
                    </div>

                    <section className="aboutText2">
                        <h3>WHY THIS IS IMPORTANT</h3>
                        <p>Alpha-sheet structures play a crucial role in the folding and function of proteins. Accurate prediction of these structures can provide insights into protein behavior and aid in drug discovery and other applications in biotechnology.</p>
                    </section>

                    <NavLink to="/" className="startLink">
                        <Button customButton={"startButton"} text={"Get Started"} />
                    </NavLink>
                </div>
            </main>
        </div>
    );
}