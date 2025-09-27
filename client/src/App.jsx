import { useState, useEffect } from 'react';
import { Container, Form, Button, Col, Row } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import NoteCard from './NoteCard';
import axios from 'axios';
// We are not relying on App.css for layout anymore

function App() {
  const [note, setNote] = useState("")
  const [notes,setNotes] = useState([])
  const [inputText, setInputText] = useState("");
  const [deletedNote,setDeletedNote] = useState(false)
  const [commentPosted, setCommentPosted] = useState(false)
  useEffect(()=>{
    async function getNotesFromDB(){
      const result = await axios.get("http://localhost:5001/notes")
      setNotes(result.data)
      setDeletedNote(false)
      setCommentPosted(false)
    }
    getNotesFromDB()
  },[note,deletedNote, commentPosted])

  async function handleNoteCreation(e) {
    e.preventDefault();
    
    setInputText("");
    try {
      await axios.post("http://localhost:5001/notes",{
        description:inputText
      })
      setNote(inputText);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundColor: '#242424'
    }}>
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Form onSubmit={handleNoteCreation}>
              <Form.Group className="mb-3">
                <Form.Label className="text-white">Note</Form.Label>
                <Form.Control
                  onChange={(e) => setInputText(e.target.value)}
                  value={inputText}
                  type="text"
                  placeholder="What are you thinking?"
                />
              </Form.Group>
              <Button variant="primary" type="submit">
                Submit
              </Button>
            </Form>
            {notes && (
              notes.map((note)=>(
                <NoteCard setDeletedNote={setDeletedNote} note={note}/>
              ))
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;