import './Button.css';

export function Button({children, variant = 'primary', onClick}) {
    return (
        <button className={`rc-button rc-button--${variant}`}>
            {children}
        </button>
    )
}