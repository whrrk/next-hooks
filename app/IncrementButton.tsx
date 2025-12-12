import { useFormStatus } from "react-dom";

const IncrementButton = () => {
    const { pending } = useFormStatus();
    
    return (
        <div>
            <button className={
                `px-4 py-2 border-2
                ${pending && "border-blue-600 !important"
                }`}
                disabled={pending}
            >
                Increment
            </button>
            <p>{pending && "送信中。。。"}</p>
        </div>
    );
};

export default IncrementButton;