type Props = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled: boolean;
};

export const ChatInput = ({ value, onChange, onSubmit, disabled }: Props) => {
  return (
    <div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder="質問を入力..."
      />
      <button onClick={onSubmit} disabled={disabled}>
        {disabled ? "考え中..." : "質問する"}
      </button>
    </div>
  );
};
