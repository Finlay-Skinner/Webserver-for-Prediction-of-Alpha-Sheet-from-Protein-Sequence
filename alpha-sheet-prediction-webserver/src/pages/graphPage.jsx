import NavBar from "../components/navBar";

export default function GraphPage() {
    return (
        <html>
            <head>
                <title>Graph Page</title>
            </head>
            <NavBar />
            <div>
                <h1>Graph Page</h1>
                <p>This is where you can view the graphs for sheet prediction results.</p>
                {/* Add your graph components here */}
            </div>
        </html>
    );
}