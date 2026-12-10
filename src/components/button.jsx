import "../styles/button.css";

export default function Button({ onClick, customButton, text }) {
    return (
        <button onClick={onClick} className={customButton}>
            {text}
        </button>
    );
}