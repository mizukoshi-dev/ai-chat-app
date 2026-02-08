type Props = {
  answer: string;
};

export const ChatAnswer = ({ answer }: Props) => {
  return (
    <div
      style={{
        marginTop: "20px",
        border: "1px solid #ccc",
        padding: "10px",
      }}
    >
      <p>{answer}</p>
    </div>
  );
};
