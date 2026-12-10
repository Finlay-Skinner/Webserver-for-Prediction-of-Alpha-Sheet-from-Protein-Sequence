import { useEffect, useState } from "react";
import "../styles/validationMessage.css";

export default function ValidationMessage({
    message,
    visible,
    type = "error",
    duration = 3000,
    onHide,
}) {
    const [show, setShow] = useState(false);

    //Interchangeable message colours, can be used for successes, warnings or errors
    const backgroundColor = {
        error: "#ff0015ff",
        warning: "#ff9100ff",
        success: "#3acc5cff",
    }[type];

    useEffect(() => {
        if (!visible) return;

        //Fade in
        setShow(true);

        //Stay visible, then fade out
        const hideTimer = setTimeout(() => {
            setShow(false);

            //Wait for fade-out animation to finish before notifying parent
            const cleanupTimer = setTimeout(() => {
                onHide && onHide();
            }, 150);

            return () => clearTimeout(cleanupTimer);
        }, duration);

        return () => clearTimeout(hideTimer);
    }, [visible, duration, onHide]);

    if (!visible) return null;

    return (
        <div
            className={`validationMessage ${show ? "show" : ""}`}
            style={{ backgroundColor }}
        >
            {message}
        </div>
    );
}