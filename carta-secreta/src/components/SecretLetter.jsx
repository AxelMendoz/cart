import Letter from "./Letter";
import data from "../data";

export default function SecretLetter({ onNext }) {
  return (
    <Letter
      text={data.letter2}
      buttonLabel="Una cosita más... 🌟"
      onNext={onNext}
    />
  );
}