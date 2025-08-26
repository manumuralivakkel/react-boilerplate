type GreetingsProps = {
  name: string;
};
function Greetings({ name }: GreetingsProps) {
  return <div>Greetings {name}</div>;
}

export default Greetings;
