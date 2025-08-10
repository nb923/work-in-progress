import underConstruction from "../public/under-construction.png";
import "./App.css";

const deadline = new Date('2025-8-12')

function getDaysBetween(targetDate: string | Date): number {
  const today = new Date();
  const target = new Date(targetDate);
  
  today.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);
  
  const timeDifference = target.getTime() - today.getTime();
  const daysDifference = timeDifference / (1000 * 3600 * 24);
  
  return Math.round(daysDifference);
}

function App() {
  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center space-y-14">
        <img
          src={underConstruction}
          alt="Under Construction"
          className="w-1/3 h-auto object-contain"
        />
        <p className="text-3xl font-mono">Please wait <b>{getDaysBetween(deadline)}</b> days</p>
      </div>
    </>
  );
}
export default App;