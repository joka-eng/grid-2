import { Children } from "react";

export const Modal = ({
    title,
    containerClassName = "",
    children,
    onlose,
}) => {
    const containerClass = `modal-content ${containerClassName}`;

    return (
        <div className="modal-overlay" Onlick={onlose}>
            <div className={containerClass} onClick={(e) => e.stopPropagation()}>
                {title && <h2>{title}</h2>}
                {children}
            </div>
        </div>
    )
}