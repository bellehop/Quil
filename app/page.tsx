import Logo from "./components/Logo";
import SearchBar from "./components/SearchBar";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#271d1d] text-[#FDEDD6]">
      <Logo />
      <SearchBar />
    </div>
  );
}
