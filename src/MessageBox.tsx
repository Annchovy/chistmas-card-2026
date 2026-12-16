import "./MessageBox.scss";

interface MessageBoxProps {
    isVisible: boolean;
    text: string;
}

export default function MessageBox({isVisible, text}: MessageBoxProps) {
    if (!isVisible) {
        return <></>;
    }
    return <div className="message"><p>{text}</p></div>;
}

