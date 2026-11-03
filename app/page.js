const nomes = ["Daniel", "Bruna", "Itamar", "Marlene"];

export default function Page() {
  return (
    <ul>
      {nomes.map((nome) => (
        <li key={nome}>{nome}</li>
      ))}
    </ul>
  );
}
