import Hello from "../components/Hello";
export default function Home() {
  console.log("this is server side component")
  return (
    <div>
      <h2 className="text-blue-500 relative top-0 left-32">Welcome Page</h2>
      <Hello />
    </div>
  );
}
