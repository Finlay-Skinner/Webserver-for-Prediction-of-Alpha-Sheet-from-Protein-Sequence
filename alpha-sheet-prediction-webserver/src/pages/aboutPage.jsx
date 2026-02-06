import NavBar from "../components/navBar";

export default function AboutPage() {
    return (
        <html>
            <head>
                <title>About Page</title>
            </head>
            <NavBar />
            <div>
                <h1>About Page</h1>
                <p>This webserver is designed to predict alpha-sheet structures from protein sequences. It uses advanced machine learning algorithms to analyze the input data and provide accurate predictions.</p>
            </div>
        </html>
    );
}