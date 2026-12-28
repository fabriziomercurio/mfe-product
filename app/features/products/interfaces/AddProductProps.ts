interface AddProductProps extends BaseProductProps {
    submit: (e: React.FormEvent<HTMLFormElement>) => void;
    handleInputChange: React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
    description: string;
    // name: string;
    handleTopPopup: React.MouseEventHandler<HTMLButtonElement>;   


}