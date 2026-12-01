export default function HomePage() {
  return (
    <>
      <h1>Home</h1>
      <p>Personal workout tracking</p>
      {Array.from({ length: 50 }, (_, index) => (
        <p key={index}>Test content {index + 1}</p>
      ))}
    </>
  )
}
