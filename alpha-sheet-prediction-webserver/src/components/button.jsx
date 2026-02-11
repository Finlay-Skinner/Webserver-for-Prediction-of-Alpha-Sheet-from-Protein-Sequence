import "../styles/button.css";

export default function Button({ onClick, children }) {
    return (
        <button onClick={onClick} className="customButton">
            {children}
        </button>
    );
}