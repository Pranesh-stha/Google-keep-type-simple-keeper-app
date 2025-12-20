import React from "react";
import AddIcon from "@mui/icons-material/Add";
import { Fab, Zoom } from "@mui/material";

function CreateArea(props) {
    const [noteDetail, setNoteDetail] = React.useState({
    title: "",
    content: ""
  });


  function takeDetail(event) {
    const {name, value} = event.target;
    setNoteDetail(prevValue=>{
      return {
        ...prevValue,
        [name]: value
      };
    })

    
  }


  function butClick(){
    
    props.onAdd(noteDetail);
    setNoteDetail({
      title: "",
      content: ""
    });
  }

  function onKeypress(event) {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault(); // ⛔ stop going down
    butClick();
  }
}


  return (
    <div>
      <form>
        <input name="title" placeholder="Title" value={noteDetail.title} onChange={takeDetail} />
        <textarea onKeyDown={onKeypress} name="content" placeholder="Take a note..." rows="3" value={noteDetail.content} onChange={takeDetail} />
        <button onClick={butClick} onKeyDown={onKeypress} type="button">Add</button>
      </form>
    </div>
  );
}

export default CreateArea;
