import React,{useContext} from 'react'
import noteContext from '../context/notes/noteContext';

const Noteitem = (props) => {
        const context = useContext(noteContext);
        const {deleteNote} = context;
        const {note, updateNote} = props;
   
    return (
        
            <div className='col-md-3'>
            <div className="card my-3" >
                  <div className="card-body">
                        <h5 className="card-title">{note.title}</h5>     
                      <i className="fa-solid fa-trash mx-2"
                      onClick={()=>{deleteNote(note._id);props.showAlert("Deleted Successfully","Success");}} ></i>
                     <i className="fa-solid fa-edit mx-2" onClick={()=>{updateNote(note); props.showAlert("Updated Successfully", "Success");}}></i>
                    </div>
                     <p className="card-text">{note.description}</p>
            </div>
            </div>
            
        
    )
}
export default Noteitem
