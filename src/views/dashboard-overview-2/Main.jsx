import Header from "@/views/dashboard-overview-2/partials/main/Header";
import Side from "@/views/dashboard-overview-2/partials/side/Side";

function Main({profile, setTitle}) {
    setTitle("Dashboard")
  return (
      <div className="grid grid-cols-12 gap-6">
        <Header profile={profile}/>
        <Side />
      </div>
  );
}

export default Main;
