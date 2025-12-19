import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import CreateArea from "./CreateArea";

function App() {
  const [details, setDetails] = React.useState([]);

  function addDetail(newDetail) {
    setDetails((prevDetails) => [...prevDetails, newDetail]);
  }

  function deleteDetail(id) {
    setDetails((prevDetails) =>
      prevDetails.filter((detail, index) => index !== id)
    );
  }

  React.useEffect(() => {
    const storedDetails = JSON.parse(localStorage.getItem("details"));
    if (storedDetails) {
      setDetails(storedDetails);
    }
  }, []);

  React.useEffect(() => {
    localStorage.setItem("details", JSON.stringify(details));
  }, [details]);

  console.log(details);

  return (
    <div>
      <Header />
      <CreateArea onAdd={addDetail} />
      {details.map((detail, index) => {
        return <Note key={index} title={detail.title} content={detail.content} id={index} onDelete={deleteDetail} />;
      })}
      <Footer />
    </div>
  );
}

export default App;
